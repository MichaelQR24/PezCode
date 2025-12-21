'use client';

import { useEffect } from 'react';

interface GoogleAdProps {
  slot: string;
  format?: string;
  layoutKey?: string;
  responsive?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const GoogleAd = ({ 
  slot, 
  format = 'auto', 
  layoutKey, 
  responsive = true, 
  className = '', 
  style 
}: GoogleAdProps) => {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <div className={className} style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-3749149522926362"
        data-ad-slot={slot}
        data-ad-format={format}
        {...(layoutKey && { 'data-ad-layout-key': layoutKey })}
        {...(responsive && { 'data-full-width-responsive': 'true' })}
      />
    </div>
  );
};

export default GoogleAd;