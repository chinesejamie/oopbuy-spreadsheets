#!/bin/bash

# =============================================================================
# OOPBUY Spreadsheets - Deployment Script
# =============================================================================
# Usage: ./deploy.sh [server_ip] [ssh_user]
# Example: ./deploy.sh 192.168.1.100 root
# =============================================================================

set -e

# Configuration
SERVER_IP="${1:-your-server-ip}"
SSH_USER="${2:-root}"
REMOTE_DIR="/var/www/oopbuy-spreadsheets"
LOCAL_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DOMAIN="oopbuy-spreadsheets.com"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}OOPBUY Spreadsheets Deployment Script${NC}"
echo -e "${GREEN}========================================${NC}"

# Check if server IP was provided
if [ "$SERVER_IP" == "your-server-ip" ]; then
    echo -e "${RED}Error: Please provide server IP as first argument${NC}"
    echo "Usage: ./deploy.sh [server_ip] [ssh_user]"
    exit 1
fi

echo -e "${YELLOW}Deploying to: ${SSH_USER}@${SERVER_IP}${NC}"
echo -e "${YELLOW}Remote directory: ${REMOTE_DIR}${NC}"

# Step 1: Build locally
echo -e "\n${GREEN}Step 1: Building production version...${NC}"
cd "$LOCAL_DIR"
npm run build

# Step 2: Create deployment package
echo -e "\n${GREEN}Step 2: Creating deployment package...${NC}"
DEPLOY_PACKAGE="/tmp/oopbuy-deploy-$(date +%Y%m%d%H%M%S).tar.gz"
tar -czf "$DEPLOY_PACKAGE" \
    --exclude='node_modules' \
    --exclude='.git' \
    --exclude='.next/cache' \
    -C "$LOCAL_DIR" .

echo "Package created: $DEPLOY_PACKAGE"

# Step 3: Upload to server
echo -e "\n${GREEN}Step 3: Uploading to server...${NC}"
scp "$DEPLOY_PACKAGE" "${SSH_USER}@${SERVER_IP}:/tmp/oopbuy-deploy.tar.gz"

# Step 4: Deploy on server
echo -e "\n${GREEN}Step 4: Deploying on server...${NC}"
ssh "${SSH_USER}@${SERVER_IP}" << 'ENDSSH'
    set -e

    # Create directory if not exists
    sudo mkdir -p /var/www/oopbuy-spreadsheets

    # Backup current deployment
    if [ -d "/var/www/oopbuy-spreadsheets/.next" ]; then
        sudo mv /var/www/oopbuy-spreadsheets /var/www/oopbuy-spreadsheets.backup.$(date +%Y%m%d%H%M%S)
        sudo mkdir -p /var/www/oopbuy-spreadsheets
    fi

    # Extract new deployment
    sudo tar -xzf /tmp/oopbuy-deploy.tar.gz -C /var/www/oopbuy-spreadsheets

    # Install dependencies
    cd /var/www/oopbuy-spreadsheets
    sudo npm ci --production

    # Set permissions
    sudo chown -R www-data:www-data /var/www/oopbuy-spreadsheets

    # Restart service
    sudo systemctl restart oopbuy-spreadsheets

    # Clean up
    rm /tmp/oopbuy-deploy.tar.gz

    echo "Deployment completed!"
ENDSSH

# Step 5: Verify deployment
echo -e "\n${GREEN}Step 5: Verifying deployment...${NC}"
sleep 3
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "https://${DOMAIN}" || echo "000")

if [ "$HTTP_STATUS" == "200" ]; then
    echo -e "${GREEN}Deployment successful! Site is live at https://${DOMAIN}${NC}"
else
    echo -e "${YELLOW}Warning: Site returned HTTP ${HTTP_STATUS}. Please check the logs.${NC}"
    echo "Check logs with: ssh ${SSH_USER}@${SERVER_IP} 'sudo journalctl -u oopbuy-spreadsheets -n 50'"
fi

# Cleanup local
rm "$DEPLOY_PACKAGE"

echo -e "\n${GREEN}========================================${NC}"
echo -e "${GREEN}Deployment Complete!${NC}"
echo -e "${GREEN}========================================${NC}"
