"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { CONSENT_CHANGED_EVENT, getAnalyticsConsent, isPlaceholderId } from "@/lib/analytics";

const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

function subscribeToConsent(callback) {
  window.addEventListener(CONSENT_CHANGED_EVENT, callback);
  return () => window.removeEventListener(CONSENT_CHANGED_EVENT, callback);
}
const getConsentSnapshot = () => getAnalyticsConsent() === "granted";
const getServerConsentSnapshot = () => false;

// Site-wide GA4 + optional Meta Pixel — loaded only once a visitor has
// granted cookie consent (see ConsentBanner) and only when a real ID is
// configured. Previously GA/Pixel were only ever loaded on /thank-you;
// this makes them available everywhere so trackEvent() (lib/analytics.js)
// works from any page. Consent lives in localStorage (an external store
// outside React), so useSyncExternalStore reads/subscribes to it directly
// rather than mirroring it into local state via an effect.
export default function Analytics() {
  const consented = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, getServerConsentSnapshot);

  if (!consented) return null;

  return (
    <>
      {!isPlaceholderId(GA_MEASUREMENT_ID) && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}

      {!isPlaceholderId(FB_PIXEL_ID) && (
        <Script id="fb-pixel-base" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${FB_PIXEL_ID}');
          fbq('track', 'PageView');`}
        </Script>
      )}
    </>
  );
}
