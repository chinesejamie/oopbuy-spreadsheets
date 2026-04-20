# OOPBUY Spreadsheets - Deployment Guide

## Server Requirements

- Ubuntu 20.04+ / Debian 11+
- Node.js 18+ (LTS)
- Nginx 1.18+
- 1GB RAM minimum
- SSL certificate (Let's Encrypt recommended)

## Quick Deployment

### 1. Server Initial Setup

```bash
# SSH into your server
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
apt install -y nodejs

# Install Nginx
apt install -y nginx

# Install Certbot for SSL
apt install -y certbot python3-certbot-nginx
```

### 2. Create Application Directory

```bash
# Create directory
mkdir -p /var/www/oopbuy-spreadsheets
chown -R www-data:www-data /var/www/oopbuy-spreadsheets
```

### 3. Upload Application Files

From your local machine:
```bash
# Option A: Using the deploy script
cd /path/to/oopbuy-spreadsheets/deployment
chmod +x deploy.sh
./deploy.sh your-server-ip root

# Option B: Manual upload
rsync -avz --exclude 'node_modules' --exclude '.git' \
  /path/to/oopbuy-spreadsheets/ \
  root@your-server-ip:/var/www/oopbuy-spreadsheets/
```

### 4. Install Dependencies on Server

```bash
cd /var/www/oopbuy-spreadsheets
npm ci --production
npm run build
```

### 5. Configure Systemd Service

```bash
# Copy service file
cp /var/www/oopbuy-spreadsheets/deployment/oopbuy-spreadsheets.service \
   /etc/systemd/system/

# Reload systemd
systemctl daemon-reload

# Enable and start service
systemctl enable oopbuy-spreadsheets
systemctl start oopbuy-spreadsheets

# Check status
systemctl status oopbuy-spreadsheets
```

### 6. Configure Nginx

```bash
# Copy nginx config
cp /var/www/oopbuy-spreadsheets/deployment/nginx.conf \
   /etc/nginx/sites-available/oopbuy-spreadsheets.com

# Create symlink
ln -s /etc/nginx/sites-available/oopbuy-spreadsheets.com \
      /etc/nginx/sites-enabled/

# Remove default site (optional)
rm /etc/nginx/sites-enabled/default

# Test configuration
nginx -t

# Reload nginx
systemctl reload nginx
```

### 7. Setup SSL with Let's Encrypt

```bash
# Get SSL certificate
certbot --nginx -d oopbuy-spreadsheets.com -d www.oopbuy-spreadsheets.com

# Test auto-renewal
certbot renew --dry-run
```

## Port Configuration

The application runs on port **3025** internally.
Nginx proxies requests from ports 80/443 to port 3025.

## Useful Commands

```bash
# View application logs
journalctl -u oopbuy-spreadsheets -f

# Restart application
systemctl restart oopbuy-spreadsheets

# Restart nginx
systemctl restart nginx

# Check nginx logs
tail -f /var/log/nginx/oopbuy-spreadsheets.access.log
tail -f /var/log/nginx/oopbuy-spreadsheets.error.log

# Check if app is running
curl http://localhost:3025

# Check public access
curl -I https://oopbuy-spreadsheets.com
```

## Updating the Site

```bash
# On server
cd /var/www/oopbuy-spreadsheets
git pull  # or rsync new files
npm ci --production
npm run build
systemctl restart oopbuy-spreadsheets
```

## Troubleshooting

### App not starting
```bash
# Check logs
journalctl -u oopbuy-spreadsheets -n 100

# Verify Node.js
node --version

# Check port availability
netstat -tlnp | grep 3025
```

### Nginx 502 Bad Gateway
```bash
# Check if app is running
systemctl status oopbuy-spreadsheets

# Check nginx upstream config
nginx -t
```

### SSL Issues
```bash
# Renew certificates
certbot renew

# Check certificate status
certbot certificates
```

## File Structure on Server

```
/var/www/oopbuy-spreadsheets/
├── .next/                 # Built Next.js files
├── node_modules/          # Dependencies
├── public/                # Static assets
├── src/                   # Source code
├── package.json
├── next.config.mjs
└── deployment/
    ├── nginx.conf
    ├── oopbuy-spreadsheets.service
    └── deploy.sh

/etc/nginx/sites-available/
└── oopbuy-spreadsheets.com

/etc/systemd/system/
└── oopbuy-spreadsheets.service
```

## Security Checklist

- [ ] Firewall configured (ufw allow 80, 443, 22)
- [ ] SSH key authentication only
- [ ] Regular security updates enabled
- [ ] Fail2ban installed
- [ ] SSL certificate auto-renewal working
- [ ] Nginx security headers enabled

## Performance Optimization

1. Enable Nginx caching (already configured)
2. Enable Gzip compression (already configured)
3. Use CDN for static assets (optional)
4. Enable HTTP/2 (already configured)

## Monitoring (Optional)

Consider setting up:
- UptimeRobot for uptime monitoring
- Google Search Console for SEO
- Cloudflare for CDN and DDoS protection
