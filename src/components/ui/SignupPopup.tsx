'use client';

import { useState, useEffect } from 'react';

const AFFILIATE_LINK = 'https://oopbuy.com/register?inviteCode=DMP60XRTF';

// Common bot/crawler user agent patterns
const BOT_PATTERNS = [
  'bot', 'crawl', 'spider', 'slurp', 'googlebot', 'bingbot', 'yandex',
  'baidu', 'duckduckbot', 'facebot', 'ia_archiver', 'semrush', 'ahref',
  'lighthouse', 'pagespeed', 'gtmetrix', 'pingdom', 'uptimerobot'
];

function isBot(): boolean {
  if (typeof window === 'undefined') return true;
  const ua = navigator.userAgent.toLowerCase();
  return BOT_PATTERNS.some(pattern => ua.includes(pattern));
}

export default function SignupPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Don't show popup to crawlers/bots
    if (isBot()) return;

    // Check if user has already dismissed the popup
    const dismissed = localStorage.getItem('signup-popup-dismissed');
    const dismissedTime = dismissed ? parseInt(dismissed, 10) : 0;
    const sevenDays = 7 * 24 * 60 * 60 * 1000;

    // Show popup after 3 seconds if not dismissed within last 7 days
    if (!dismissed || Date.now() - dismissedTime > sevenDays) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('signup-popup-dismissed', Date.now().toString());
  };

  const handleSignup = () => {
    localStorage.setItem('signup-popup-dismissed', Date.now().toString());
    window.open(AFFILIATE_LINK, '_blank', 'noopener,noreferrer');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Popup */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 animate-popup">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Schliessen"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Gift icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <h3 className="text-2xl font-bold text-center text-gray-900 mb-2">
          Exklusives Coupon-Paket!
        </h3>
        <p className="text-center text-gray-600 mb-6">
          Registriere dich jetzt bei OOPBUY und erhalte ein <span className="font-semibold text-pink-600">grosses Coupon-Paket</span> mit exklusiven Rabatten auf deine ersten Bestellungen!
        </p>

        {/* Benefits */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <ul className="space-y-2">
            <li className="flex items-center text-sm text-gray-700">
              <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Mehrere Willkommens-Coupons
            </li>
            <li className="flex items-center text-sm text-gray-700">
              <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Rabatte auf Versandkosten
            </li>
            <li className="flex items-center text-sm text-gray-700">
              <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Exklusive Neukunden-Angebote
            </li>
          </ul>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleSignup}
          className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
        >
          Jetzt kostenlos registrieren
        </button>

        <p className="text-xs text-center text-gray-500 mt-4">
          Kostenlose Registrierung - Keine Verpflichtungen
        </p>
      </div>
    </div>
  );
}
