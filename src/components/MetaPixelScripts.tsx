"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export default function MetaPixelScripts() {
  const pathname = usePathname();
  const [pixelId, setPixelId] = useState("");
  const [gaId, setGaId] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.settings) return;
        if (data.settings.metaPixelEnabled && data.settings.metaPixelId) {
          setPixelId(String(data.settings.metaPixelId).trim());
        }
        if (data.settings.googleAnalyticsId) {
          setGaId(String(data.settings.googleAnalyticsId).trim());
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Track PageView on route changes once Meta Pixel is loaded
  useEffect(() => {
    if (pixelId && typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }, [pathname, pixelId]);

  const safePixelId = pixelId.replace(/[^a-zA-Z0-9_-]/g, "");
  const safeGaId = gaId.replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <>
      {safePixelId && (
        <Script id="myomed-meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${safePixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {safeGaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${safeGaId}`}
            strategy="afterInteractive"
          />
          <Script id="myomed-ga4" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${safeGaId}');
            `}
          </Script>
        </>
      )}
    </>
  );
}
