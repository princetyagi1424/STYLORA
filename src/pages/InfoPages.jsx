import { Link, useLocation } from 'react-router-dom';

const pages = {
  '/about': [
    'About STYLORA',
    'Making shopping easier.',
    [
      'STYLORA is a product discovery and budget-shopping website. Browse selected listings from Amazon, Flipkart, Meesho, Myntra and AJIO in one place.',
      'STYLORA is not the seller of these products. The original marketplace handles sales, payments, delivery, returns and customer support.',
    ],
  ],
  '/affiliate-disclosure': [
    'Transparency',
    'Affiliate disclosure.',
    [
      'Current product cards use direct marketplace links. Affiliate tracking is not enabled in this release, and STYLORA does not currently claim any commission.',
      'If approved affiliate links are added in the future, the relationship will be clearly disclosed near the relevant links and on this page.',
    ],
  ],
  '/privacy': [
    'Your data',
    'Privacy policy.',
    [
      'Saved product IDs are stored only in your browser’s local storage. Smart Stylist preferences are processed in your browser.',
      'This release does not include customer accounts, checkout, payment processing, advertising pixels or server-side analytics. Once you visit a marketplace, its own privacy policy applies.',
    ],
  ],
  '/terms': [
    'Please read',
    'Terms of use.',
    [
      'STYLORA is a product discovery interface, not a marketplace seller or payment processor.',
      'Prices, ratings, sellers, images and availability come from marketplace listing snapshots; they are not live API feeds. Prices can change based on size, colour, coupon, location, stock and delivery. Verify product details on the original store before ordering.',
      'The terms and return policies of the relevant marketplace apply to purchases.',
    ],
  ],
  '/contact': [
    'Say hello',
    'Contact STYLORA.',
    [
      'For broken links or product corrections, raise an issue in the STYLORA GitHub repository.',
      'A public business contact address will be added once a dedicated support channel is available.',
    ],
  ],
};

export default function InfoPages() {
  const { pathname } = useLocation();
  const page = pages[pathname];

  if (!page) {
    return (
      <section className="container-wide py-20 text-center">
        <h1 className="text-2xl font-bold">Page not found.</h1>
        <Link to="/" className="mt-4 inline-block text-[#315b4c] underline">
          Back to home
        </Link>
      </section>
    );
  }

  return (
    <section className="container-wide min-h-[55vh] py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow text-[#315b4c]">{page[0]}</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{page[1]}</h1>
        <div className="mt-6 space-y-4 text-sm leading-7 text-[#555]">
          {page[2].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
