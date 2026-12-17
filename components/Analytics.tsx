import Script from 'next/script';

/**
 * Google Analytics 4 — loaded only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set.
 * No tracking ID is hard-coded. Add a cookie-consent mechanism before enabling
 * analytics if your audience or policies require it (e.g. visitors from the EU).
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
