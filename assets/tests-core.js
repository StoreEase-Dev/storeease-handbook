/* The tester guide's data. HOW TO ADD A TEST (do this in the same change that adds a feature):
   1. Add a row to the right tests-*.js file: t('AREA-nn', title, who, before, [steps], [what you should see], '<the new LIST_VERSION>').
      The last value dates the test; without it the test counts as part of the first list and is never marked NEW.
      Never reuse or renumber an id: testers note ids down and their save files refer to them.
   2. Raise LIST_VERSION below to today's date. Tests whose `added` date is later than a tester's save file are shown as NEW.
   3. A technical word a beginner may not know goes into GLOSSARY: it is explained automatically where it appears.
   Write for someone who has never worked in IT: say where to click, what to type, what appears. */
window.LIST_VERSION = '2027-01-17';
window.TESTS = [];
window.AREAS = [
  { k: 'ACC', n: 'Sign up and sign in (shop owner)', d: 'Making an account, verifying the email, logging in and out, passwords, profile.' },
  { k: 'SET', n: 'Shop settings and going live', d: 'Name, logo, look, payment methods, return windows, publishing the shop.' },
  { k: 'CAT', n: 'Products and categories', d: 'Adding, changing and removing what the shop sells, photos, importing from a file.' },
  { k: 'INV', n: 'Stock and sales records', d: 'How stock goes up and down, recording sales made outside the website.' },
  { k: 'ORD', n: 'Orders (shop owner side)', d: 'Receiving, moving, cancelling and getting paid for orders.' },
  { k: 'SHP', n: 'Shopping (the shopper side)', d: 'What a shopper does on the shop website, from browsing to a delivered order.' },
  { k: 'RET', n: 'Returns and replacements', d: 'A shopper asks to return or replace something and the shop decides.' },
  { k: 'CUS', n: 'Customers', d: 'The shop owner’s list of people who bought, notes, blocking, export.' },
  { k: 'STF', n: 'Staff and roles', d: 'Adding helpers who can use only the parts of the dashboard they are given.' },
  { k: 'ANA', n: 'Analytics (reports)', d: 'The numbers page: sales, top products, customers.' },
  { k: 'BIL', n: 'Plans and billing (shop owner side)', d: 'What the owner sees about their plan, invoices, changing or cancelling it, services.' },
  { k: 'ADM', n: 'Admin portal (StoreEase operator)', d: 'What the StoreEase team does: businesses, recording payments, plans, coupons, services, refunds, tax.' },
  { k: 'DOM', n: 'Custom domain', d: 'Using the shop’s own web address instead of the StoreEase one.' },
  { k: 'TPL', n: 'Templates (designs)', d: 'Releasing a template, the admin’s screens, the owner’s editor, versions, plans, Private templates, moving shops.' },
  { k: 'EML', n: 'Emails', d: 'Every email the system sends, and when.' },
  { k: 'SEC', n: 'Safety checks', d: 'Things that must NOT work: seeing another shop’s data, using pages without logging in.' },
  { k: 'SUP', n: 'Support tickets', d: 'Owners write to StoreEase in tickets that work like a chat; StoreEase answers from the admin.' },
  { k: 'SMK', n: 'Quick checks after a deploy', d: 'About 20 minutes: is everything up, did the new parts arrive, did nothing old break. Do these first; the detailed tests come after.' },
  { k: 'UIX', n: 'Loaders and scrollbars', d: 'The waiting animations while a page loads, and the scrollbars everywhere.' },
  { k: 'MOB', n: 'Phone and keyboard', d: 'The same journeys on a small phone screen and with the keyboard only.' }
];
/* Short helper used by the test files. */
window.t = function (id, title, who, pre, steps, expect, added) {
  window.TESTS.push({ id: id, title: title, who: who, pre: pre, steps: steps, expect: expect, added: added || '2026-12-10' });
};
window.GLOSSARY = [
  { t: 'Browser', a: ['web browser'], d: 'The program you use to open websites: Chrome, Edge, Safari or Firefox. This guide assumes Google Chrome.' },
  { t: 'Address bar', a: ['web address', 'URL'], d: 'The long box at the top of the browser where a website address (like https://admin.storeease.in) is typed or shown.' },
  { t: 'Tab', d: 'One page open inside the browser. Several tabs can be open at once, next to each other along the top.' },
  { t: 'Private window', a: ['incognito', 'incognito window'], d: 'A browser window that forgets who is logged in when you close it. Use one per person you are pretending to be, so logins do not mix. In Chrome: three dots menu, then New Incognito window (keyboard: Ctrl+Shift+N).' },
  { t: 'Refresh', a: ['reload'], d: 'Loading the page again to see its newest version. Press F5, or the circular arrow next to the address bar.' },
  { t: 'Log in', a: ['sign in', 'logged in', 'log out', 'sign out', 'logged out'], d: 'Proving who you are with your email and password. Logging out ends that. The system remembers you were logged in until you log out or close a private window.' },
  { t: 'Dashboard', d: 'The shop owner’s control room: products, orders, customers, settings, billing. Reached after logging in at auth.storeease.in.' },
  { t: 'Admin portal', a: ['admin'], d: 'The StoreEase team’s control room, at admin.storeease.in. It manages every business on the platform. Only the owner of StoreEase gives out its login. Each person has their own, because it also asks for a code from their phone.' },
  { t: 'Authenticator app', a: ['phone code', 'recovery code'], d: 'A free app on your phone (Google Authenticator, Microsoft Authenticator) that shows a new 6-digit number every 30 seconds. The admin portal asks for it when you sign in. Recovery codes are ten spare codes for the day you lose the phone.' },
  { t: 'Storefront', a: ['shop website'], d: 'The public website of one shop, the one shoppers see (for example priya.storeease.in).' },
  { t: 'Shop owner', a: ['owner'], d: 'The person who runs a business on StoreEase and uses the dashboard.' },
  { t: 'Shopper', a: ['customer'], d: 'Someone who buys from a shop’s website. They log in with a code sent by email, not a password.' },
  { t: 'Staff', a: ['staff member', 'sub-user'], d: 'A helper the owner adds to the dashboard. What they can see and do depends on the role the owner gives them.' },
  { t: 'Role', a: ['roles'], d: 'A named set of permissions, such as “Shop assistant”, that decides which parts of the dashboard a staff member can use.' },
  { t: 'Business', a: ['tenant'], d: 'One shop on StoreEase. Each business has its own products, orders and customers, kept separate from every other business.' },
  { t: 'Subdomain', a: ['shop link'], d: 'The first part of a shop’s address, such as “priya” in priya.storeease.in. It is chosen at sign-up and can never be changed.' },
  { t: 'Verification code', a: ['login code', 'OTP'], d: 'A 6-digit number sent to your email to prove the address is yours. Type it into the box on the page. It stops working after about 10 minutes.' },
  { t: 'Plus address', a: ['plus addressing'], d: 'A trick with Gmail: name+shop1@gmail.com and name+shop2@gmail.com both arrive in name@gmail.com but count as different addresses, so one inbox can serve many test accounts.' },
  { t: 'Draft', d: 'Work that is saved but not live yet. Shoppers cannot see a draft.' },
  { t: 'Publish', a: ['published', 'unpublish', 'unpublished'], d: 'Making something live so the public can see it. Unpublishing takes it down again without deleting it.' },
  { t: 'Template', a: ['templates'], d: 'A complete look for a shop website (home page, shop page, product page, cart). The owner picks one and changes its text, photos and colours.' },
  { t: 'Colour look', a: ['colour looks', 'colour card', 'recipe', 'recipes'], d: 'A ready-made set of ten colours for a shop (page, cards, text, buttons, header and so on). The template’s designer makes some; the shop owner can make and save their own. A look that is hard to read is never used.' },
  { t: 'Version', a: ['versions'], d: 'A numbered release of a template, like 1.0.0 or 1.1.0. A published version never changes; improvements arrive as a new version.' },
  { t: 'Release notes', d: 'A short text saying what changed in a new version, written for shop owners.' },
  { t: 'Screenshot', a: ['screenshots'], d: 'A picture of what is on your screen. On Windows press Windows+Shift+S; on a Mac press Shift+Command+4; on a phone press the power and volume-down buttons together.' },
  { t: 'Plan', a: ['plans'], d: 'What a business pays for. Plans differ in limits (how many products, staff) and features. The lowest plan is called Chai, the top plan Full Thali; the admin can rename plans.' },
  { t: 'Subscription', d: 'A business’s active purchase of a plan for a period of 1, 6 or 12 months. A business has none until someone records a payment.' },
  { t: 'Welcome Days', d: 'Free extra days added to a business’s first purchase (7, 15 or 30 depending on the period).' },
  { t: 'Grace period', a: ['grace'], d: 'A few extra days after a plan runs out or is cancelled before the shop is closed.' },
  { t: 'Credit', d: 'Money value left over from an unused part of a plan when the owner moves to a different plan. It can be spent on the next payment.' },
  { t: 'Coupon', a: ['coupons'], d: 'A code that takes money off a first payment.' },
  { t: 'Invoice', a: ['invoices'], d: 'The bill a business receives from StoreEase for a payment. Can be downloaded as a PDF.' },
  { t: 'Razorpay', d: 'The payment company StoreEase uses to take online payments from shop owners. On the test system it is in test mode: no real money moves. See “Testing payments” on this page.' },
  { t: 'Razorpay test dashboard', a: ['test dashboard'], d: 'Razorpay’s own website where payments and auto-pays can be seen and triggered while testing. Log in at dashboard.razorpay.com with the login your team lead gives you, and keep the Test Mode switch on.' },
  { t: 'Auto-pay', a: ['auto pay', 'automatic payment'], d: 'The owner approves once, and the plan is paid again by itself on every renewal date. The owner can turn it off at any time; the plan then stays paid until its date.' },
  { t: 'Webhook', a: ['webhooks'], d: 'A message Razorpay sends to StoreEase to say a payment happened. Testers do not handle it; they only see its result a few seconds later.' },
  { t: 'Business number', a: ['business id'], d: 'The number at the end of a business’s address in the admin portal (for example 42 in /businesses/42). It is how you find the shop’s auto-pay in the Razorpay test dashboard.' },
  { t: 'GSTIN', d: 'The 15-character number a business gets when it registers for GST. For testing use `27AABCU9603R1ZX`.' },
  { t: 'GST', d: 'Goods and Services Tax, the Indian sales tax. StoreEase and each shop can switch it on; prices then include it or have it added.' },
  { t: 'Quote', a: ['quotes'], d: 'A price offer from StoreEase for a custom service. The owner must accept it before any payment.' },
  { t: 'COD', a: ['cash on delivery'], d: 'Cash on delivery: the shopper pays the delivery person in cash when the order arrives.' },
  { t: 'UPI', d: 'The Indian instant bank-transfer system (Google Pay, PhonePe and so on). A shop can ask shoppers to pay to its UPI ID, outside StoreEase.' },
  { t: 'QR code', d: 'A square pattern a phone camera can read. Here it opens the UPI payment app with the amount filled in.' },
  { t: 'Stock', a: ['stock count', 'inventory'], d: 'How many pieces of a product the shop has. It goes down when an order is placed.' },
  { t: 'Order status', d: 'Where an order is: pending (just placed), confirmed, shipped, delivered, or cancelled. It moves one step at a time.' },
  { t: 'Sales channel', a: ['channels'], d: 'Where a sale happened outside the website, such as Instagram, WhatsApp or in person.' },
  { t: 'CSV', d: 'A plain table saved as a file that opens in Excel or Google Sheets. Used to import many products at once or to export a list.' },
  { t: 'Spreadsheet', d: 'Excel, Google Sheets or similar: a program with a grid of rows and columns.' },
  { t: 'Suspend', a: ['suspended', 'suspension'], d: 'The admin closes a business: its shop shows a “closed” page and staff are signed out. The owner can still log in to see why.' },
  { t: 'Domain', a: ['custom domain'], d: 'A web address you own, such as www.priyapickles.com, as opposed to priya.storeease.in.' },
  { t: 'DNS record', a: ['TXT record', 'CNAME record', 'DNS'], d: 'A setting at the company where a domain was bought that says where the website lives. Adding one is done by the domain owner or a helper.' },
  { t: 'SDK', d: 'The toolkit a template developer uses. Testers do not need it.' },
  { t: 'CDN', d: 'A network of fast servers that hold files (template files, pictures) close to the shopper.' },
  { t: 'Pipeline', a: ['Release workflow', 'workflow'], d: 'The automatic steps that check a new template, upload it and tell StoreEase it exists.' },
  { t: 'Sample shop', a: ['preview', 'live preview'], d: 'A demo shop with made-up products used to show a template. The preview in the editor is a sample shop with the owner’s own name, colours and logo.' },
  { t: 'Private template', a: ['Private'], d: 'A template made for chosen shops only. Other shops never see it exists.' },
  { t: 'Premium template', a: ['Premium'], d: 'A template that needs a plan that includes premium templates. Shops on a lower plan see it locked.' },
  { t: 'Gallery', d: 'The page of cards where the owner chooses a template.' },
  { t: 'Idempotent', d: 'Doing the same thing twice has the same effect as doing it once. Here it means pressing Place order twice does not create two orders.' },
  { t: 'Bug', a: ['bug report'], d: 'Something that does not behave the way it should. Your job is to find them and describe them clearly.' },
  { t: 'Expected result', a: ['you should see'], d: 'What the system is supposed to do at that step. If what you see is different, the test fails.' },
  { t: 'Environment', a: ['dev', 'test system'], d: 'One running copy of StoreEase. You test on the dev copy at storeease.in, where nothing is real money or real customers.' }
];
