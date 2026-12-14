import Script from 'next/script';
import '@/styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Script id="google-analytics" strategy="afterInteractive">{`
        (function () {
          if (location.hostname !== 'quote.qwabi.co.za') return;
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
          gtag('js', new Date());
          gtag('config', 'G-ZL6564HKED');

          var script = document.createElement('script');
          script.async = true;
          script.src = 'https://www.googletagmanager.com/gtag/js?id=G-ZL6564HKED';
          document.head.appendChild(script);
        })();
      `}</Script>
    </>
  );
}
