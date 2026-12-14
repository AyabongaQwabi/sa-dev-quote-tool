import Head from 'next/head';
import Link from 'next/link';

/**
 * Landing: link to the quote tool. Optional; you can redirect or replace with a full landing.
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-4">
      <Head>
        <title>Developer Quote Tool | App and website pricing calculator</title>
        <meta name="description" content="Free quote calculator for South African developers: set your hourly rate, pick app or website features and get an estimate of scope, time and cost in rand." />
        <link rel="canonical" href="https://quote.qwabi.co.za/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://quote.qwabi.co.za/" />
        <meta property="og:title" content="Developer Quote Tool | App and website pricing calculator" />
        <meta property="og:description" content="Free quote calculator for South African developers: set your hourly rate, pick app or website features and get an estimate of scope, time and cost in rand." />
        <meta name="twitter:card" content="summary" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Developer Quote Tool", "url": "https://quote.qwabi.co.za", "applicationCategory": "BusinessApplication", "operatingSystem": "Any", "description": "Free quote calculator for South African developers: set your hourly rate, pick app or website features and get an estimate of scope, time and cost in rand.", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "ZAR"}}) }} />
      </Head>
      <h1 className="text-3xl font-bold text-cyan-800 dark:text-cyan-200 mb-4">
        Developer quote tool
      </h1>
      <p className="text-cyan-700 dark:text-cyan-300 mb-8 max-w-md text-center">
        Price app and website projects using your hourly rate and experience.
        Select features, adjust timeline, and export your quote.
      </p>
      <Link
        href="/get-a-quote"
        className="rounded-md bg-cyan-600 px-6 py-3 text-white font-medium hover:bg-cyan-700 transition-colors"
      >
        Get a quote →
      </Link>
    </div>
  );
}
