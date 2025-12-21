'use client';

import Script from 'next/script';

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

const GoogleAdSense = () => {
  return (
    <Script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3749149522926362"
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
};

export default GoogleAdSense;