import { Link, useLocation } from 'react-router-dom';

const pages = {
  '/about': ['STYLORA', 'Shopping, made simple.', [
    'STYLORA is an order-taking and fulfilment service. Customers select products on STYLORA, choose a payment method, and receive order updates in their STYLORA account.',
    'After an order is placed, the STYLORA admin checks the supplier listing, purchases the product from the source store and arranges delivery to the customer. Customers do not need to visit the supplier marketplace to place the order.',
    'Product images are taken from the actual listed product source. Product availability and supplier prices can change, so the admin verifies them before purchase.',
  ]],
  '/affiliate-disclosure': ['Pricing transparency', 'How STYLORA prices work.', [
    'STYLORA is not using affiliate links in this order flow. The price shown to customers includes the STYLORA service margin.',
    'The current pricing rule is 7% above the stored supplier-price snapshot for online payment and 10% above that snapshot for cash on delivery. Amounts are rounded to the nearest rupee and are shown before the order is placed.',
    'The supplier price can change before the admin places the purchase. If the selected product is unavailable or its price changes materially, STYLORA must contact the customer before proceeding. Any refund, cancellation or revised-price agreement must be handled by STYLORA support.',
  ]],
  '/privacy': ['Your information', 'Privacy policy.', [
    'To take and fulfil an order, STYLORA stores the account email and the name, mobile number and delivery address provided at checkout. Order items, selected payment method, totals and order-status updates are also stored.',
    'Customer order records are access-controlled. Supplier URLs and supplier purchase information are kept in the private admin workspace and are not included in the public product catalogue.',
    'Online payments, once enabled, will be processed by the configured payment provider. STYLORA should not collect or store card or UPI credentials in its own database. Customers may contact STYLORA to request help with their account or order records.',
  ]],
  '/terms': ['Before placing an order', 'Terms & fulfilment.', [
    'When you place an order, you are placing it with STYLORA. STYLORA admin then arranges the product purchase from a supplier marketplace and coordinates delivery to the address submitted at checkout.',
    'The online price currently uses a 7% service margin and the COD price uses a 10% service margin over the supplier-price snapshot. The selected total is shown before the order is submitted. Delivery charges, if any, must be disclosed before the order is confirmed.',
    'Supplier stock, size, colour, seller and price can change. The admin must check the live product listing before buying. STYLORA should not proceed at a materially different price without the customer’s agreement.',
    'Order updates such as Ordered from supplier, On the way, At nearby hub and Delivered are entered by the STYLORA admin. They reflect the latest fulfilment information received by STYLORA.',
    'Cancellation, return, replacement, refund, delivery timelines, warranty handling, tax invoices and grievance contacts need to be supplied and published by the business before accepting real customer orders. This website build does not itself create courier coverage, seller contracts or a legal compliance registration.',
  ]],
  '/contact': ['Customer support', 'Contact & order help.', [
    'For help with a placed order, sign in and open My Orders so that you can refer to your order number.',
    'STYLORA’s public support email, phone number, business address and grievance contact have not yet been supplied. Add verified business contact details here before accepting live customer orders.',
  ]],
};

export default function InfoPages() {
  const { pathname } = useLocation();
  const page = pages[pathname];
  if (!page) return <section className="container-wide py-20 text-center"><h1 className="text-2xl font-bold">Page not found.</h1><Link to="/" className="mt-4 inline-block text-[#875d57] underline">Back to home</Link></section>;
  return <section className="container-wide min-h-[55vh] py-10 sm:py-16"><div className="mx-auto max-w-3xl"><p className="eyebrow text-[#875d57]">{page[0]}</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">{page[1]}</h1><div className="mt-6 space-y-4 text-sm leading-7 text-[#555]">{page[2].map((paragraph)=><p key={paragraph}>{paragraph}</p>)}</div></div></section>;
}
