// components/GoogleAnalyticsScript.tsx
'use client';

import Script from 'next/script';

const GoogleAnalyticsScript = () => {
  return (
    <>
      <script
        async
        data-cfasync="false"
        src="https://www.googletagmanager.com/gtag/js?id=G-F3C6E8XRP0"
      ></script>
      <script
        data-cfasync="false"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-F3C6E8XRP0', {
              page_path: window.location.pathname,
            });
          `,
        }}
      ></script>
    </>
  );
};

export default GoogleAnalyticsScript;