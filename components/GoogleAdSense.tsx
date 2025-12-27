'use client';

import Script from 'next/script';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    adsbygoogle: any[];
  }
}

const GoogleAdSense = () => {
  return (
    <script
      async
      data-cfasync="false"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3749149522926362"
      crossOrigin="anonymous"
    ></script>
  );
};

export default GoogleAdSense;