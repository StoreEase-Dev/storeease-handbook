/* Tests: analytics, billing, admin, domain, templates, emails, safety, phone. See tests-core.js for how to add one. */
var C_ADMIN = 'Platform admin (you need the admin login from the StoreEase owner: it is never written in this guide)';

t('ANA-01', 'Sales numbers match the orders', 'Shop owner', 'A shop with some delivered, some cancelled orders.', [
  'Open **Analytics** and choose a date range that contains your orders.',
  'Add up the delivered orders yourself from the Orders page.',
  'Compare with the revenue figure.'
], [
  'Revenue counts delivered orders only; cancelled orders are not counted.',
  'Changing the date range changes the numbers. Dates follow Indian time.'
]);

t('ANA-02', 'Top products and customers', 'Shop owner', 'Orders of at least three products from two shoppers.', [
  'Look at the top-products list and the customers figures (new and returning).',
  'Use the **View as table** option under a chart.'
], [
  'The most ordered product is first. A shopper who ordered twice counts as returning.',
  'Each chart can be read as a table, and a chart with fewer than two points shows a number instead.'
]);

t('ANA-03', 'What needs your attention', 'Shop owner', 'A pending order.', [
  'Open the dashboard Home.'
], [
  'Pending orders, payments to confirm and other waiting items are listed with a way to open each.'
]);

t('BIL-01', 'A new shop has no plan', 'Shop owner', 'A brand-new verified shop, nobody has recorded a payment.', [
  'Open **Billing**.'
], [
  'There is a clear banner that no plan is active, the lowest plan’s limits apply, and the shop cannot be published until a plan is paid.'
]);

t('BIL-02', 'After a payment is recorded', 'Shop owner and admin', 'The admin records a payment for your shop (ADM-04).', [
  'Refresh **Billing**.',
  'Look at the plan card, the invoice list and your email.'
], [
  'The plan card shows the plan, the period, the date paid until, Welcome Days and your usage against the limits.',
  'An invoice is listed and a receipt email arrives.'
]);

t('BIL-03', 'Download an invoice', 'Shop owner', 'At least one invoice.', [
  'In **Billing** press the download for an invoice. Open the PDF.'
], [
  'A PDF opens with the business name, invoice number, plan, period and amount. It works with GST off too; with GST on (ADM-14) it also shows the tax.'
]);

t('BIL-04', 'Ask for a cheaper plan or to stop renewing', 'Shop owner', 'A shop on a paid plan.', [
  'In **Billing** choose a cheaper plan (or a shorter period) for when the paid time ends.',
  'Look at what the page says. Then undo your request.'
], [
  'Nothing is paid or refunded by asking. The page says what will change and when.',
  'Undoing removes the request. Renewing the old plan while a request stands is refused until you undo it.'
]);

t('BIL-05', 'Cancel with a refund', 'Shop owner and admin', 'A shop that paid for more than 29 days still unused (a 6- or 12-month plan).', [
  'In **Billing** choose to cancel and read what the page offers.',
  'Confirm. Look at the new state.',
  'As the admin open **Refunds** and find the refund due (ADM-13).'
], [
  'The owner is told a refund is due and a 7-day grace period starts; the shop keeps working during it.',
  'The admin sees a refund due for the unused money; StoreEase does not move the money itself.'
]);

t('BIL-06', 'Cancel with little time left', 'Shop owner', 'A shop whose paid period has 29 days or fewer left.', [
  'Choose to cancel.'
], [
  'It turns into “stop renewing”: no refund, the shop runs until the paid date.'
]);

t('BIL-07', 'Move to a smaller plan: choose what stays', 'Shop owner and admin', 'A shop with more products than the smaller plan allows (a 50-product limit is typical). The admin moves the shop to the smaller plan (ADM-05 or ADM-04).', [
  'Open the dashboard. Look for the **choose what stays** screen.',
  'Pick the products and staff that stay, then confirm.',
  'Or do nothing for 7 days (an admin can tell you when the automatic choice runs).'
], [
  'You are asked to pick within 7 days. Products you do not pick are hidden (never deleted); staff you do not pick are deactivated.',
  'If you do nothing, the system keeps the best-selling products and longest-serving staff.'
]);

t('BIL-08', 'Buy a service', 'Shop owner and admin', 'A shop and the admin’s service catalogue (ADM-12).', [
  'In **Billing** or the services area open the list of services.',
  'Buy a fixed-price service. Then ask for a quote for a custom service.',
  'The admin sends a quote (ADM-12). Accept it as the owner.'
], [
  'A fixed service makes an order at today’s price, to be paid on the website (BIL-19) or by an admin recording a payment on it.',
  'A quote must be accepted by the owner before it can be paid.'
]);

t('BIL-09', 'GST note on StoreEase’s prices', 'Shop owner and admin', 'GST switched on in the admin’s Tax settings (ADM-14).', [
  'As the owner open **Billing**.',
  'Have the admin change **Include GST** to **Exclude GST**, then reload. Then switch GST off and reload.'
], [
  'Next to the plan prices and the service prices a line says whether they include GST or exclude it, with the rate.',
  'With GST off there is no such line.'
], '2026-12-14');

t('ADM-01', 'Admin login', C_ADMIN, 'The admin address `https://admin.storeease.in` and your login.', [
  'Open `https://admin.storeease.in`. Try a wrong password.',
  'Log in correctly.',
  'Open the admin address with a shop owner’s login in another window.'
], [
  'A wrong password is refused with one clear message.',
  'The admin menu appears after login. A shop owner’s login never works on the admin portal.'
]);

t('ADM-02', 'Find a business', C_ADMIN, 'Logged in to the admin portal.', [
  'Open **Businesses**. Search by business name, then by the shop link, then by the owner’s email.',
  'Use the status filter and sort by newest, name, and 30-day orders.'
], [
  'Every search finds the right business; the numbers (plan, products, 30-day orders) are shown. Paging works.'
]);

t('ADM-03', 'A business’s page', C_ADMIN, 'A business that has orders and a plan.', [
  'Open a business from the list.',
  'Look at the overview, plan and payments and the billing log.'
], [
  'You see the owner, plan and subscription dates, the payments and a log of what admins did to its billing.'
]);

t('ADM-04', 'Record a payment (new subscription)', C_ADMIN, 'A shop with no plan (BIL-01). The owner says they paid (by UPI, bank transfer or cash).', [
  'Open the business and choose to record a payment.',
  'Pick a plan, a period of 1, 6 or 12 months and how it was paid. Read the preview.',
  'Record it.',
  'Check the owner’s email and Billing page.'
], [
  'The preview shows the price, any Welcome Days and the date it will be paid until.',
  'After recording: an invoice and a receipt email exist, the business is on the plan, and the owner can publish (SET-06). Welcome Days appear on a first purchase only.',
  'Recording a first purchase for the same owner and phone on another shop gives no second Welcome Days.'
]);

t('ADM-05', 'Upgrade in the middle of a plan (credit)', C_ADMIN, 'A shop with an active paid plan.', [
  'Record a payment for a different plan or period.',
  'Read the preview: it shows the unused value turning into credit.',
  'Record it, once spending some credit and once without.',
  'Look at the credit balance on the business.'
], [
  'The old subscription ends, its unused paid value becomes credit, unused Welcome Days move to the new plan.',
  'The invoice shows the full price, the payment shows the cash actually paid.',
  'You can add or remove credit by hand with a reason; the balance never goes below zero.'
]);

t('ADM-06', 'Extend days', C_ADMIN, 'A shop with an active plan.', [
  'On the business page choose **Extend days**. Type a number of days and a reason. Save.',
  'Look at the billing log.'
], [
  'The paid-until date moves later by those days. The action and your reason are in the billing log.'
]);

t('ADM-07', 'Suspend and reactivate a business', C_ADMIN, 'A test business with an owner, a staff member and a published shop.', [
  'Suspend it. A reason is required: try without one first.',
  'Open the shop address; log in as the owner; as the staff member.',
  'Reactivate it with a note.'
], [
  'Without a reason it is refused. The owner is emailed the reason.',
  'The public shop shows a “closed” page. Staff are signed out; the owner can still log in and sees why.',
  'After reactivating, everything works again.'
]);

t('ADM-08', 'Delete and restore a business', C_ADMIN, 'A TEST business you do not need.', [
  'Delete it: type a reason and type the shop link to confirm.',
  'Open its shop address and try to sign up with the same shop link.',
  'Restore it.'
], [
  'After deleting, the shop address says it is not a shop and the link cannot be reused.',
  'Restoring brings the business back with its data.'
]);

t('ADM-09', 'Plans and prices', C_ADMIN, 'Logged in to the admin portal. Change nothing on a plan real customers use; edit only a test plan, or put values back after the test.', [
  'Open **Plans**. On a test plan press **Edit plan**: change a limit and switch “premium templates” on or off, then **Save**.',
  'Press **Edit plan** again, change the description and press **Save**. Read the warning, then confirm.',
  'Press **Set a new price**, enter a different monthly price, press **Save price** and confirm.',
  'Press **Set a new price** again and press **Save price** without changing anything.'
], [
  'The changes show on the owners’ Billing page.',
  'Changing only limits or switches asks nothing and the version number stays the same.',
  'A new description or price first warns that it creates a new version; after you confirm, the number on the plan card goes up by one.',
  'Saving the same price is refused with “That is already the price.”'
], '2026-12-28');

t('ADM-10', 'Coupons', C_ADMIN, 'A shop with no plan.', [
  'Open **Coupons** and make a coupon: a code, a percentage with a cap, a number of uses.',
  'Record a first payment using the coupon (ADM-04).',
  'Try the same coupon on the shop’s second payment, then a wrong code, then after switching the coupon off.'
], [
  'The coupon reduces the first payment only.',
  'Every refusal shows the same single message (“This coupon isn’t valid for this business, plan and period.”) so nobody can guess which part was wrong.'
]);

t('ADM-11', 'Offers for a first Full Thali purchase', C_ADMIN, 'Logged in to the admin portal.', [
  'Open **Offers**. Edit the wording or amount of the offer for 6 months.',
  'Switch one off and back on.'
], [
  'Changes affect later purchases only. A switched-off offer is not given.'
]);

t('ADM-12', 'Services and quotes', C_ADMIN, 'Logged in. A business that asked for a quote (BIL-08).', [
  'Open **Services**. Edit a fixed service’s price and switch one off and on.',
  'Open the order and send a quote with lines, a delivery date and days valid.',
  'Edit the quote before it is paid.',
  'Make a quote of ₹10,000 or more and record the payments.'
], [
  'A quote you edit has to be accepted again by the owner.',
  'A quote of ₹10,000 or more is paid in two halves.',
  'A service payment makes a service invoice and never a plan payment.'
]);

t('ADM-13', 'Refunds owed', C_ADMIN, 'A refund due from a cancel (BIL-05).', [
  'Open **Refunds**.',
  'Press **Mark paid** and type the bank or Razorpay reference.'
], [
  'The refund moves from Due to Paid. A reference is required.'
]);

t('ADM-14', 'GST on StoreEase’s own charges', C_ADMIN, 'Logged in.', [
  'Open **Tax settings**. Tick **Charge GST** and press Save with the other boxes empty.',
  'Choose **Include GST**, keep rate 18, type any name and address and the GSTIN `27AABCU9603R1ZX`, save, then record a payment.',
  'Change **Your prices** to **Exclude GST**, save, and record another payment.',
  'Untick **Charge GST**, save, and record another.'
], [
  'Saving with missing details is refused with a message naming them. No state is asked for.',
  'Include: the amount to collect is the plan price; the invoice PDF shows how much of it is GST.',
  'Exclude: before you save the payment you see the GST and a higher amount to collect (₹999 becomes ₹1,178.82); the invoice says GST is added to the price.',
  'Off: the invoice has no GST.'
], '2026-12-14');

t('ADM-15', 'Billing settings', C_ADMIN, 'Logged in.', [
  'Open **Billing settings**. Set the grace days to 5 and save, then try 40.',
  'Set the earlier reminder to 3 while the reminder is 7, and save.',
  'Set **Services paid in two halves from** to 5000, save, and open a service order priced ₹6,000.',
  'Put every value back: 5 → 7, 7, 15, 29, 10000, 7.'
], [
  'Every value is saved and still there after reloading. 40 grace days is refused.',
  'An earlier reminder that is not further ahead than the reminder is refused (0 means none).',
  'The ₹6,000 order now asks for ₹3,000 first.'
], '2026-12-14');

t('ADM-16', 'Platform analytics', C_ADMIN, 'Logged in.', [
  'Open **Analytics**. Change the date range.',
  'Look at the tiles (income per month, paying and suspended businesses, signups, orders).'
], [
  'Figures change with the range and compare to the previous period. Months before the first record say there is no data rather than showing zero.'
]);

t('DOM-01', 'Add a custom domain (first half only)', 'Shop owner', 'Only if the owner gives you a domain to use. Otherwise mark **Skipped**.', [
  'Open **Domain**. Add a subdomain you own, such as `shop.yourdomain.com`.',
  'Copy the two records shown (a TXT and a CNAME) and give them to whoever manages the domain.',
  'Press **Check now** before the records exist, then again after.',
  'Remove the domain.'
], [
  'Before the records exist the check says not yet; nothing breaks.',
  'After they exist it becomes verified.',
  'Note: full HTTPS for a custom domain is not finished yet, so do not expect the shop to open on it.'
]);

t('TPL-01', 'A new template reaches the admin (developer side)', 'Developer or the person who merges templates', 'The release set-up is done (see the rollout runbook).', [
  'Merge a template change whose `version` is new and watch the **Release** workflow on GitHub.',
  'Run the Release workflow again with no changes.',
  'Change a file but keep the same version and merge.'
], [
  'The first run ends green and the admin **Templates** page lists it under **Waiting to be set up**.',
  'The second run succeeds and does nothing new.',
  'The third fails and says to raise the version number.'
]);

t('TPL-02', 'Screenshots are required before a template goes on sale', C_ADMIN, 'A template waiting to be set up (TPL-01) and four picture files (PNG, JPG or WebP, each under 5 MB): a desktop and a phone view of the home page, a product page and the cart.', [
  'In **Templates** press **Set up as a new template** (Regular, Public) and create it.',
  'Open it. Press **Publish** on its version and write release notes. Then look at the **Sale** box.',
  'Under **Screenshots** read the line that says how many are needed. Add three pictures.',
  'Look at the **Sale** box again.',
  'Add a fourth. Then try a PDF file instead of a picture.',
  'Move one picture earlier, remove one, and add it back.'
], [
  'The page says “0 of 4 needed”; **Put on sale** is grey and the Sale box marks screenshots **To do**.',
  'With three it is still grey; with four the line says enough and **Put on sale** can be pressed.',
  'A PDF is refused before it is sent. Order changes and removals show at once. The first picture is the one on the gallery card.'
]);

t('TPL-03', 'Publish a version and put the template on sale', C_ADMIN, 'A template with four screenshots (TPL-02).', [
  'Check the owner’s Templates gallery first: the template should not be there yet.',
  'Publish the version with release notes, if not done already (try with the notes empty first).',
  'Press **Put on sale** in the **Sale** box.',
  'Open the owner’s gallery again.'
], [
  'Empty notes are refused. After publishing, the status is **On sale**.',
  'The template now shows in the owner’s gallery with its first screenshot.'
]);

t('TPL-04', 'The owner’s gallery', 'Shop owner', 'A shop on the lowest plan and a template on sale.', [
  'Open **Templates** in the dashboard.',
  'Use the tag filter.',
  'Open a regular template and press **Start designing**.'
], [
  'Cards show the first screenshot, a plan badge and tags. What is live is on top (“Live now”), then “Your saved designs”, then the rest.',
  'A Premium card is open too: it says “Try it on any plan. Publishing needs a higher plan” with a link to see plans.',
  'The owner’s live shop does not change by opening a template. Store settings has no template picker, only a note that points to Templates.'
]);

t('TPL-05', 'Edit with live preview and autosave', 'Shop owner', 'A template started (TPL-04).', [
  'Change the headline text. Watch the preview.',
  'Wait for “Saved”, then refresh the page.',
  'Type more than the limit, then type a bad link such as `not a link`.',
  'Switch the preview between Desktop and Mobile.'
], [
  'The preview updates as you type; the page shows saving then saved; your text is still there after a refresh.',
  'Each problem shows a message beside the setting and the review button stays blocked until it is fixed.',
  'The preview narrows to a phone width on Mobile.'
]);

t('TPL-06', 'Photos and galleries in the editor', 'Shop owner', 'A template that has a photo setting and a photo gallery setting.', [
  'Upload a photo to a photo setting, then two photos to a gallery.',
  'Reorder and remove gallery photos.',
  'Try a file that is not a picture.'
], [
  'Photos upload and appear in the preview; the gallery order changes; a non-picture is refused.'
]);

t('TPL-07', 'Review, publish, discard, go back', 'Shop owner', 'A design with unpublished changes.', [
  'Press **Review and publish** and read the warning and the list of changes.',
  'Press **Publish now**. Open the shop address in a Private window.',
  'Make more changes, do not publish: look at the shop again.',
  'Throw the changes away (confirm). Then publish twice with different text and press **Go back to the earlier design**.'
], [
  'The box warns that the shop changes for every shopper at once, and lists exactly what changes. Publish makes it live; unpublished edits never show to shoppers.',
  'Throwing away returns the editor to what is published. Going back asks first and restores the earlier published design.'
]);

t('TPL-08', 'Only one design is live at a time', 'Shop owner', 'Two templates available.', [
  'Choose and publish a second template.',
  'Look at the shop and the first template’s page.'
], [
  'The shop shows the second design. The first is no longer live (its settings are kept).'
]);

t('TPL-09', 'A new version arrives', 'Admin and shop owner', 'A live shop on version 1.0.0 and a version 1.1.0 released by the pipeline (TPL-01).', [
  'As the admin add the new build as a version of the template and publish it with release notes.',
  'Look at the live shop.',
  'As the owner open the template: you should be told a newer version is ready. Open it as a draft, read the review, publish.'
], [
  'The live shop does NOT change when the version is published.',
  'The owner sees “A newer version is ready”, the release notes, and what was added or dropped (settings that still exist are kept).',
  'Only after the owner publishes does the shop move to 1.1.0.'
]);

t('TPL-10', 'Retire a version', C_ADMIN, 'A published version some shop uses and a newer one.', [
  'Retire the older version.',
  'As an owner on the retired version try **Go back** to it from a newer one.'
], [
  'Shops already on it keep working. The retired version cannot be newly chosen and going back to it is refused with a clear message.'
]);

t('TPL-11', 'Plans: premium templates can be tried, published only on a plan that has them', 'Shop owner and admin', 'A template set to Premium and two shops, both paid: one on a plan with premium templates, one without.', [
  'As the lower shop open the Premium template, start designing, change a setting and look at the preview.',
  'Press **Review and publish**.',
  'As the other shop open it, change a setting and publish.'
], [
  'The lower shop can choose, edit and preview it, and sees a “Premium design” note. In the review box it is told its plan does not include the template and **Choose a plan** goes to Billing; there is no Publish button, and the server refuses a publish too.',
  'The other shop can publish it.'
]);

t('TPL-19', 'Colours come from the template, not Store settings', 'Shop owner', 'A template whose designer added a colour setting (an accent, for example).', [
  'Open **Settings** and look for any colour picker.',
  'Open **Templates**, start the template and find its colour setting.',
  'Change the colour and look at the preview, then save and publish.'
], [
  'Store settings has no colours.',
  'The template’s own colour setting is there, with the name the designer gave it.',
  'The preview and the published shop use the colour you picked for that template.'
], '2026-12-20');

t('TPL-17', 'A shop with no plan can edit but not publish', 'Shop owner', 'A new shop that has not paid, and a Regular template on sale.', [
  'Open **Templates**, choose a Regular template, change its settings and look at the preview.',
  'Press **Review and publish**.',
  'Press **Choose a plan**.'
], [
  'Everything can be edited and previewed and the changes are saved.',
  'The box says “You are not on a plan yet”, with no Publish button.',
  'Billing opens with the plans. After paying, publishing works.'
], '2026-12-19');

t('TPL-18', 'Switch the version from the editor', 'Shop owner', 'A template with two released versions and a design on the older one.', [
  'In the editor open the **Version** list and pick the other version.',
  'Confirm.',
  'Check the settings, then publish.'
], [
  'A box says settings that still exist keep their values and shoppers see nothing until publish.',
  'The editor opens the other version as a draft; the review lists any added or dropped settings.',
  'Publishing makes that version live.'
], '2026-12-19');

t('TPL-12', 'A Private template', 'Admin and two shop owners', 'A Private template made for shop A only, A on a premium plan.', [
  'As shop A open the gallery. As shop B open the gallery.',
  'As shop A start designing it.'
], [
  'Only shop A sees it, marked “Made for you”. Shop B never sees that it exists.',
  'Shop A can use it. If it is not on a premium plan it can try the design but publishing needs the higher plan.'
]);

t('TPL-13', 'Dropping to a lower plan', 'Shop owner and admin', 'A shop using a Premium template on a premium plan.', [
  'The admin moves the shop to a plan without premium templates.',
  'Open the owner’s Templates page and the shop.',
  'Wait 7 days (or ask a developer to run the plan sweep) and look again.'
], [
  'The design stays and can still be edited, with a Premium note and the date the grace period ends; it can no longer be published. Shoppers see no change for 7 days.',
  'After the grace the shop shows the default template (TPL-14) and the owner’s settings are kept. Upgrading lets the owner publish the kept design again.'
]);

t('TPL-14', 'The default template', C_ADMIN, 'Two Regular, Public templates on sale and one Premium. A live test shop that has published no template, and one that has.', [
  'Open **Templates** and look for the word **Default**. Open the other Regular template and press **Make this the default**.',
  'Open the website of the shop that published none, then the website of the other shop.',
  'As the owner of the first shop open **Templates**.',
  'As the admin try to take the default template off sale. Then open the Premium template.',
  'As the owner publish a template of your choice and open the website again.'
], [
  'Exactly one template is marked **Default**, and the mark moves to the one you pressed.',
  'The first shop shows the new default with its own name and products. The other shop did not change.',
  'The card of that template says **On your shop until you publish one**.',
  'The default one has no buttons to take it off sale or retire it, and says why. The Premium one cannot be made the default.',
  'The shop shows the template the owner published.'
], '2027-01-15');

t('TPL-15', 'Preview a template before publishing it', C_ADMIN, 'A template that has been set up (TPL-01).', [
  'Open **Templates**, open the template and press **Preview 1.0.0** next to the version.',
  'Inside the preview click **Shop**, then a product, then the cart.',
  'Press **Phone**, then **Desktop**.',
  'Press **Back to the template**.'
], [
  'A shop called Sample Store appears in the chosen design, with made-up products.',
  'The pages open inside the preview; the admin menu stays where it is.',
  'Phone shows a narrow screen, Desktop a wide one.',
  'Nothing was published by looking.'
], '2026-12-13');

t('TPL-16', 'Try every setting before publishing', C_ADMIN, 'A template version that has been set up (TPL-01).', [
  'Open the template and press **Preview 1.0.0**.',
  'Under **Template settings** change each setting; try a very long headline.',
  'Under **Sample shop** change the shop name, a colour and the font, and add a logo.',
  'Press **Home**, **Shop**, **Product**, **Cart** and **Page not found**, each on **Desktop**, **Tablet** and **Phone**.',
  'Press **Back to the defaults**.'
], [
  'The settings are the ones the designer put in that version, the same an owner gets.',
  'The sample shop follows every change without saving anything.',
  'Nothing overlaps or is cut off on any page or screen size.',
  'The settings return to how they were.',
  'When you are satisfied, **Publish** is on the same page.'
], '2026-12-15');

t('TPL-20', 'A new version of a template: set it up, try it, publish it', C_ADMIN, 'A template live on version 1.0.0 and a build of 1.1.0 released by the pipeline (TPL-01). The developer raised `version` in `template.json`.', [
  'Open **Templates**. Under **Waiting to be set up** find the row for 1.1.0.',
  'Read the line under the name, then press **Set up as new version**.',
  'On the preview page look for a way to pick a version number or to change anything about the template.',
  'Press **Publish 1.1.0**, leave the notes empty and press **Publish**, then write the notes in plain words and publish again.',
  'In a Private window start a brand-new shop (or use one that has not chosen this template) and open the template in **Templates**.',
  'As the owner of a shop on 1.0.0 open the template.'
], [
  'The row says it is a new version of the template and shows the latest version it has now.',
  'The preview of 1.1.0 opens by itself. The only action is **Publish**: there is no version picker.',
  'An empty note is refused (“Write what changed…”). With notes it publishes.',
  'The new shop has 1.1.0 selected and the notes are shown; 1.0.0 can still be chosen from the list.',
  'The shop on 1.0.0 keeps 1.0.0 and is offered 1.1.0 with the notes (see TPL-09).'
], '2026-12-30');

t('TPL-21', 'Colour looks: the owner picks, changes and saves', 'Shop owner', 'A shop with a logo, a published template whose build carries colour looks (a version made with colour roles, for example clean-store 1.1.0), and a paid plan.', [
  'Open **Templates**, start the template and look at the first section, **Design**.',
  'Change **Your brand colour**, then press each card in turn and watch the preview.',
  'Change one of the ten colours (for example **Buttons**) to a very light yellow on a white page.',
  'Press **Fix it**. Then change **Buttons** to a colour you like.',
  'Under **Name your look** type a name (for example `My look`) and press **Save look**.',
  'Press another card, then press `My look` again.',
  'Press **Review and publish** and read the list of changes; publish.',
  'Delete `My look` with its delete button.'
], [
  'Each card is a small picture of a shop in that look, with its name under it that fits the card. The preview follows every card at once.',
  'Changing the brand colour changes the cards (the looks follow the brand colour).',
  'The unreadable colour shows in the preview only: a warning lists what is hard to read with its numbers and **Fix it** makes it readable.',
  'As soon as a colour is changed the choice moves to the card **Custom**, and a box to name and save the look appears under the colours. It is only kept as a look after it is named and saved.',
  '`My look` brings its colours back when pressed again. Saved looks work in every template of the shop.',
  'The review lists “Colours”; after publishing the live shop uses the colours.',
  'After the delete the card is gone. A shop keeps at most 10 saved looks; trying an 11th says so.'
], '2026-12-30');

t('TPL-22', 'Colour looks work in every template, and a shop with no choice looks as before', 'Shop owner', 'The same shop with two templates (any two, for example clean-store and modern-d2c) and a saved look (TPL-21).', [
  'Open the first template, pick the saved look and look at the preview: page, cards, buttons, header, small grey text, lines.',
  'Open the second template and pick the same saved look.',
  'On either, press the card called **Template’s own**.',
  'Open a shop that never touched colours.'
], [
  'The colours are the same colours in both templates, each drawn in that template’s own way. Nothing becomes unreadable (white text on white, for example).',
  'The template’s own card puts the designer’s original colours back exactly.',
  'The shop that never chose colours looks exactly as it did before the colour picker existed.'
], '2026-12-30');

t('TPL-23', 'The admin tries the designer’s colour looks on well-known logos', C_ADMIN, 'A template version waiting to be published whose build carries colour looks (TPL-20).', [
  'Open the version’s **Preview** page. Look at its two sections, **Design** and **Parameters**, and for any “Sample shop” part.',
  'In **Parameters** find **Or try a well-known logo** and press a few brands one by one, including **CRED** and **Pale yellow (hard case)**.',
  'In **Design** press each look card.',
  'Look for a way to save, delete or change a colour there; press **Phone**, then **Tablet**, and the page buttons **Shop** and **Cart**.',
  'Read the line under the cards.'
], [
  'There are only two sections and no “Sample shop” settings. Each brand card shows that brand’s own logo (a brand whose file is not added yet shows its name on its colour).',
  'Pressing a logo shows it on the sample shop, a loader covers **Design** and the preview for a moment while its colours are worked out, and then the looks follow the logo. Nothing is saved.',
  'Each look shows on the preview. The ten colours are shown but cannot be changed.',
  'There is no save, delete or **Fix it** button. **Publish** is the only action. The pages and the three sizes all work.',
  'The line says either that every look reads well on all 20 logos, or which look is hard to read on which logo. If one is hard to read, do not publish: send it back to the developer.'
], '2026-12-30');

t('TPL-24', 'Unreadable colours can never be published (safety)', 'Shop owner', 'A shop in the colour editor (TPL-21).', [
  'Set **Text** and **Page** to nearly the same colour.',
  'Try to publish. Then press **Fix it** and publish.'
], [
  'The preview shows the hard-to-read set, but it cannot be saved or published; the page tells you what is wrong.',
  'After **Fix it** the set is readable and can be published.',
  'The shop never goes live with colours a shopper cannot read.'
], '2026-12-30');

t('SUP-01', 'Open a ticket and read the answer', 'Shop owner and admin', 'A TEST shop with its owner signed in, an admin signed in, and the StoreEase team address set in the admin (SUP-13).', [
  'As the owner open **Support** in the menu. Press **New ticket**.',
  'Leave the title empty and look at **Open ticket**. Choose **Something is not working**, write a title and a message, and press **Open ticket**.',
  'As the admin open **Support**. Find the ticket. Look at who asked and which shop.',
  'As the admin open the ticket, write an answer and press **Send**.',
  'As the owner open the ticket again.'
], [
  'The page lists the owner’s tickets (empty at first) and **New ticket** shows a form with five choices: Help using StoreEase, Something is not working, Billing question, Template or colours help, Something else.',
  'The button is greyed out while the title or message is empty. After sending, the ticket opens as a chat with the owner’s message on the right and the status **Waiting for StoreEase**. The team address gets an email that says a ticket was opened, without the message text.',
  'The admin list shows the ticket number, title, type, the shop name, the asker’s name and **Waiting for us**.',
  'The answer appears on the left of the chat and the admin’s status becomes **Waiting for the shop**. The person who opened the ticket gets an email that says there is a message, without its text.',
  'The answer is there, written by the admin’s name with “(StoreEase)”, and the status is **Your turn**.'
], '2027-01-04');
t('SUP-02', 'Close and reopen a ticket', 'Shop owner and admin', 'The ticket from SUP-01.', [
  'As the owner press **Close ticket**.',
  'As the admin open the same ticket and try to write in it.',
  'As the owner type a new message in the closed ticket and send it.',
  'As the admin close the ticket from the admin.'
], [
  'The chat shows “The owner closed this ticket.” and the status is **Closed**. The box now says **Write to reopen this ticket**.',
  'There is no box to write in: the page says the ticket is closed and the owner can reopen it.',
  'The ticket opens again with a note that it was reopened, and the status is **Waiting for StoreEase**.',
  'The ticket closes with “StoreEase closed this ticket.” The owner can still reopen it for 14 days.'
], '2027-01-04');
t('SUP-03', 'Limits and privacy', 'Shop owner and staff', 'Two TEST shops, and a team member in the first shop whose role has no Support access.', [
  'As the second shop’s owner try to open the first shop’s ticket by typing its address (…/support/<number>).',
  'Sign in as the team member without Support access and look at the menu.',
  'Give that team member’s role the **Support** access (Staff and roles, Roles) and look again.',
  'As the owner open twenty tickets and then try a twenty-first.'
], [
  'The page says the ticket could not be found. The second shop never sees the first shop’s tickets.',
  'There is no **Support** in the menu.',
  'The team member now sees **Support** and can open and write tickets.',
  'The twenty-first is refused with a message to close one first.'
], '2027-01-04');
t('SUP-04', 'Buy the store setup in a pop-up', 'Shop owner', 'A TEST shop with Razorpay in test mode (see BIL tests), signed in as the owner. No store setup bought yet.', [
  'Open **Billing**. In **Services**, find **Done-for-you store setup** and press **Buy**.',
  'Look at the pop-up. Type a wrong coupon code and press **Apply**. Then clear it.',
  'Press **Pay ₹…** and pay with the Razorpay test card.',
  'Look at the pop-up after the payment, and then at **Services** on the Billing page.'
], [
  'A pop-up opens: what the service is, its price, a coupon box with **Apply**, and a **Pay** button that shows the amount.',
  'A wrong code is refused with one clear message and the amount stays the same. A real coupon changes the amount on the button.',
  'Razorpay’s window opens and the payment completes.',
  'The pop-up says the payment was received and links to your ticket. On Billing the **Buy** button is replaced by **Open your ticket**.'
], '2027-01-04');
t('SUP-05', 'The paid setup ticket and the billing log', 'Shop owner and admin', 'The shop from SUP-04.', [
  'As the owner open **Support** and open the new ticket.',
  'Try to close it.',
  'As the admin open **Support** and find the ticket. Read the first line.',
  'As the admin open the business, then its **Billing log**.'
], [
  'The ticket is called **Store setup (order #…)** and its first line says **Payment successful** with the amount and the invoice number.',
  'There is no **Close ticket** button for the owner: only StoreEase closes this ticket.',
  'The ticket shows the shop and who bought. The first line matches what the owner saw.',
  'The log has a row for the payment with the price billed (price, GST and any coupon), shown as done by **The shop owner**.'
], '2027-01-04');
t('SUP-06', 'Only one setup ticket, and a refund closes it', 'Shop owner and admin', 'The shop from SUP-04 with its open setup ticket.', [
  'As the owner try to open a new ticket and look at the list of types.',
  'As the admin refund the store setup order (Services, the order, **Refund**).',
  'As the owner look at the ticket and at **Services** on Billing.'
], [
  'The five usual types are offered; **Store setup** is not one of them.',
  'The refund is recorded as before.',
  'The ticket is closed with a note that the order was refunded, and **Buy** is back on Billing.'
], '2027-01-04');
t('SUP-07', 'Add a StoreEase staff member with a role', 'Admin with full access', 'An email address that is not used in the admin yet, whose inbox you can open.', [
  'In the admin open **Staff**. Press **Add a role**, name it **Test support**, set Support to **Can look and change** and Businesses to **Can look**, and save.',
  'Press **Add a person**, fill in a name, the email and the role **Test support**, and send.',
  'Open the email and its link. Try a password of 5 letters, then choose one of at least 12.',
  'Open the same link again and try to save another password.',
  'Sign in at the admin address with the new password.'
], [
  'The role is in the list with **0 people**.',
  'The person is in the list, marked **No password yet**. Nobody was asked to invent a password for them.',
  'The link opens the **admin** address, not the customer sign-in. The short password is refused; the long one is saved.',
  'It says the link has expired or was already used.',
  'The menu shows only **Businesses** and **Support**.'
], '2027-01-05');
t('SUP-08', 'A role really limits a person', 'The staff member from SUP-07, and an admin', 'Two browsers: the staff member in one, the admin in the other.', [
  'As the staff member open a business.',
  'Type the address of the refunds page (**/refunds**) in the browser.',
  'Open **Support** and answer a ticket.',
  'As the admin edit **Test support** and set Support to **No access**. Then the staff member reloads the page.',
  'As the admin look at your own row in **Staff**. Then switch the staff member off.'
], [
  'A note says you can look but not change anything. There are no Suspend or Delete buttons and no payment cards.',
  'It says **Your role does not include this page**.',
  'The answer is sent.',
  '**Support** is gone from the menu at once, without signing in again.',
  'Your own row has no buttons. The staff member is signed out and cannot sign in.'
], '2027-01-05');
t('SUP-09', 'Ask an owner to let a StoreEase person in', 'Admin with full access, and a shop owner', 'A TEST shop with one open ticket and one closed ticket, a second TEST shop with an open ticket, and a StoreEase staff member whose role has **May be asked into shops** on (Staff page).', [
  'In the admin open the first shop’s business page and find **StoreEase staff in this shop**. Press **Edit the role**, set Catalog to **View and change**, and save.',
  'Choose the person and leave the ticket number empty.',
  'Try the number 999999999, then the closed ticket’s number, then the other shop’s ticket number.',
  'Give the open ticket’s number and press **Ask the owner**.',
  'As the owner, open the email and the ticket.'
], [
  'The role is saved, and the box says what it allows.',
  '**Ask the owner** cannot be pressed.',
  'Each is refused with its own reason: there is no such ticket, it is closed, it was made by another business.',
  'The person is listed as **Waiting for the owner**. The staff seats used did not change.',
  'The email links to the ticket. The ticket shows who would like to work in the store and what they could do.'
], '2027-01-06');
t('SUP-10', 'The owner says yes, and Open shop works', 'Shop owner and StoreEase staff member', 'The waiting request from SUP-09. Two browsers.', [
  'As the staff member sign in to the admin and open **My shops**.',
  'As the owner press **Give access** in the ticket. Look at the button in the box before and after ticking.',
  'As the staff member reload **My shops** and press **Open shop**.',
  'In the shop’s dashboard look at the menu, then try to open Billing and Team by typing their address.',
  'As the owner open **Team**, then **Roles**.'
], [
  'The shop is listed as **Waiting for the owner**, with no **Open shop** button.',
  '**Give access** works only after the tick. The ticket then says the person can work in your store.',
  'The shop’s dashboard opens without asking for another password.',
  'Only what the role allows is there (Catalog). Billing and Team are refused.',
  'The person is in Team with a link to the ticket and no **Edit** button. **StoreEase to store** is in Roles, marked **Set by StoreEase**, and cannot be edited or deleted.'
], '2027-01-06');
t('SUP-11', 'Access ends when it should', 'Shop owner, admin and StoreEase staff member', 'A person who is in a TEST shop (SUP-10), with the shop’s dashboard open in their browser.', [
  'As the owner close the ticket. Then the staff member clicks anything in the shop.',
  'Reopen the ticket by writing in it, ask again, say yes, open the shop. This time the owner presses **Take away access** in the ticket.',
  'Ask again and say yes. This time the admin presses **Remove** on the business page.',
  'Ask again and say yes. This time switch the person off on the admin’s **Staff** page.'
], [
  'They are signed out of the shop, and it is gone from **My shops**. The ticket says they no longer have access.',
  'They are signed out of the shop straight away.',
  'The same, and the ticket says so.',
  'They are out of the shop and out of the admin.'
], '2027-01-06');
t('SUP-12', 'The owner says no, and giving less is told', 'Shop owner and admin', 'A TEST shop with an open ticket, and a team member of that shop whose role has Support.', [
  'As the admin ask for a person. As the team member open the ticket.',
  'As the owner press **Decline**.',
  'As the admin ask again, and the owner says yes. Then the admin presses **Edit the role** and sets Catalog to **View only**.',
  'As the owner look at the last line of the ticket.'
], [
  'The team member sees the request, but it says only the owner can answer.',
  'The ticket says you said no, and the admin’s page says **The owner said no**.',
  'Asking again works, and the role is saved.',
  'A line says what StoreEase can do in the shop now. You are not asked anything.'
], '2027-01-09');
t('SUP-13', 'Who is told', C_ADMIN, 'A mailbox you can read, and a TEST shop.', [
  'Open **Support** and scroll to **Who is told**. Type “abc” and press **Save address**.',
  'Type the mailbox’s address and save. Reload the page.',
  'As the shop’s owner open a ticket.',
  'Empty the box and save. As the owner write in the ticket again. Put the right address back afterwards.'
], [
  'It is refused with a message under the box.',
  'It says **Saved**, and the address is still there after the reload.',
  'The mailbox gets an email about the new ticket.',
  'No email arrives, but the message is in the ticket.'
], '2027-01-07');
t('SUP-14', 'Every quote has its own ticket', 'Shop owner and admin', 'A TEST shop that has no open request for the service you pick.', [
  'As the owner open **Billing**, and under Services press **Request a quote** for a custom look. Describe what you want and send it.',
  'Open the order and press **Write to us in its ticket**.',
  'As the admin open **Services**, open that order and follow the ticket link. Ask a question there.',
  'As the admin send the quote. As the owner answer the question, then accept the quote.',
  'As the admin quote another TEST business from the Services page, without a request.'
], [
  'The request is sent.',
  'The ticket is called “Quote: … (order #…)” and your description is its first message.',
  'The order has no message box of its own. The question shows in the owner’s ticket.',
  'The quote can be accepted while the ticket stays open. The ticket can be closed like any other.',
  'That business has a ticket saying StoreEase made a quote, and it is their turn to write.'
], '2027-01-07');
t('SUP-15', 'The old ways in are gone, and nothing was lost', 'Shop owner and admin', 'After the deploy. If you can, a TEST shop that had a help request, order messages or a paid store setup **before** it.', [
  'As the owner open **Team**.',
  'Open **Support**.',
  'As the admin look at the menu and at a business’s page.',
  'If the shop had a paid store setup that was not live: look for its ticket and ask for a person with its number.'
], [
  'There is no “Need a hand?” box and no approval card. StoreEase people from before are no longer in the list.',
  'The old help request is a ticket (open or closed, as it was), and old order messages are in the order’s ticket with their old dates.',
  'There is no **Setup access** in the menu or on the page, only **StoreEase staff in this shop**.',
  'There is a **Store setup** ticket for it, and asking works as in SUP-09.'
], '2027-01-07');
t('SUP-16', 'Staff can switch shops but not add one', 'StoreEase staff member and shop owner', 'A StoreEase staff member who is in one TEST shop (SUP-10), and a second TEST shop with an open ticket.', [
  'As the staff member press **Open shop** and look at the shop’s name at the top of the menu.',
  'Get into the second shop the same way (ask with its ticket number, its owner says yes). Go back to the first shop, reload the page and press the shop’s name.',
  'Pick the second shop.',
  'As a shop owner, open your own dashboard and press the shop’s name.'
], [
  'The name is shown, but it is not a button.',
  'The menu lists the second shop. There is no **Add a business**.',
  'The second shop’s dashboard opens.',
  'The owner still sees **Add a business**.'
], '2027-01-08');
t('SUP-17', 'Signing out of the admin closes the shops too', 'StoreEase staff member', 'You are in a TEST shop (SUP-10), with the admin and the shop open in two tabs of one browser, and you are signed in to the admin nowhere else.', [
  'At the shop sign-in page (auth.storeease.in) try your admin email and password.',
  'In the admin tab sign out. Wait 15 minutes, then reload the shop tab.',
  'Sign in to the admin again, open **My shops** and press **Open shop**.'
], [
  'It is refused, unless you also have a shop login of your own with that email.',
  'The shop asks you to sign in.',
  'The shop opens again. The owner does not have to say yes a second time.'
], '2027-01-08');
t('SUP-18', 'More rights need a new yes from the owner', 'Shop owner, admin and StoreEase staff member', 'A person who is in a TEST shop (SUP-10). The shop’s role does not have Orders. A mailbox for the owner.', [
  'As the admin open the shop’s page, press **Edit the role**, set Orders to **View only** and save.',
  'As the staff member reload the shop’s dashboard.',
  'As the owner read your email and open the ticket. Press **No**.',
  'As the admin ask for Orders again. As the owner press **Yes, allow this**, tick the box and press **Allow this**.',
  'As the staff member reload the shop’s dashboard.',
  'As the admin add one more right. As the owner press **Yes, allow this** and tick the box, but wait. The admin now adds another right and saves. Then press **Allow this**.'
], [
  'It says that what you added works once the owner says yes, and the page shows what is waiting.',
  'Orders is still not in the menu.',
  'The email links to the ticket. The card names each right and what works now. After **No** the card is gone and the ticket says nothing changed.',
  'The card is gone and the ticket says you agreed.',
  'Orders is in the menu now.',
  'It is refused: StoreEase changed what it asks for. Close the box and the card shows the new question.'
], '2027-01-09');
t('SUP-19', 'Set up your phone for the admin', 'StoreEase staff member', 'Your own admin login, never signed in since this release (or your phone code was reset). A phone with a free authenticator app. A mailbox you can read.', [
  'Sign in at admin.storeease.in with your email and password.',
  'Scan the square with the app and type the 6 digits. Try to go on without ticking the box.',
  'Keep the ten codes somewhere, tick the box and press **Open the admin**. Read your email.',
  'Sign out and sign in again. Type 000000 first, then the digits from the app.'
], [
  'The password alone does not open the admin: it shows a square to scan.',
  'Ten recovery codes are shown. The button does not work until you tick the box.',
  'The admin opens. An email says a phone was set up.',
  'No square this time. 000000 is refused; the digits from the app let you in.'
], '2027-01-12');
t('SUP-20', 'Lost phone and wrong codes', 'StoreEase staff member', 'SUP-19 done, with your recovery codes at hand.', [
  'Type your password. On the code page press **I don’t have my phone** and type a recovery code.',
  'Scan the new square, finish, and sign in once more. Try the same recovery code again.',
  'Type a wrong code five times. In between go back and type your password again.',
  'Wait 15 minutes and sign in normally.'
], [
  'A new square is shown for the new phone. An email says a recovery code was used.',
  'You get ten new codes. The old recovery code is refused.',
  'After five wrong codes you are told to wait. Typing the password again does not give you more tries.',
  'You are in.'
], '2027-01-12');
t('SUP-21', 'Reset the phone code of a colleague', C_ADMIN, 'A second person on the Staff page who did SUP-19, and one with a role that has less than yours.', [
  'Open **Staff** and press **Reset the phone code** beside the person. Read the warning, then confirm.',
  'As that person reload the admin.',
  'As that person sign in again.',
  'Look at your own row, and sign in to a shop as a shop owner.'
], [
  'The row then says **No phone code yet**.',
  'They are signed out within 15 minutes, and get an email.',
  'They have to set up their phone again.',
  'You cannot reset yourself. A shop owner is never asked for a code.'
], '2027-01-12');
t('SUP-22', 'Reset the sign-in of a business', 'Admin, shop owner and shop staff', 'A TEST shop whose owner’s mailbox you can read, with two staff members. The owner and one staff member are signed in, each in their own browser.', [
  'As the admin open the business and press **Reset sign-in**. Read the warning. Try the last button before typing the shop’s name.',
  'Write a reason, type the name and press **Reset sign-in**.',
  'Reload the owner’s and the staff member’s dashboards. Then try to sign in with their old passwords.',
  'Open the shop’s website and add a product to the cart.',
  'As the owner open the email, choose a new password and sign in.'
], [
  'The warning says what happens and which email gets the link. The last button does not work yet.',
  'A message says who was emailed and that 2 staff members wait.',
  'Both are signed out at once. The owner’s old password is refused. The staff member is told to ask the shop owner.',
  'The website works as always.',
  'The owner is in.'
], '2027-01-12');
t('SUP-23', 'The owner lets people back in', 'Shop owner and shop staff', 'Right after SUP-22.', [
  'As the owner open **Team**.',
  'Press **Let back in** for one person and **Keep out** for the other.',
  'As both staff members try to sign in with their usual passwords.'
], [
  'A box says how many people are waiting for your yes. Nobody was let in by itself.',
  'The first is Active again. The second is Deactivated.',
  'The first gets in with the same role as before. The second does not.'
], '2027-01-12');
t('STF-10', 'A StoreEase staff member cannot start a business', 'Staff member', 'A staff member of a TEST shop (their own sign-in, approved by the owner).', [
  'Sign in at the customer sign-in page with the staff member’s email.',
  'On **Your businesses**, look for an **Add a business** button.',
  'Sign in with an account that owns a shop and look at the same page.'
], [
  'You reach **Your businesses** and see the shop you work in.',
  'There is no **Add a business** button for the staff member.',
  'The owner still sees **Add a business**.'
], '2027-01-03');
t('STF-11', 'Signing in before an owner has approved you', 'Staff member and admin', 'A person added as staff for a TEST shop who the owner has not approved yet.', [
  'At the customer sign-in page, sign in with that person’s email and password.',
  'At the admin sign-in page, sign in with the same email and password.'
], [
  'The message says **You are not in a shop yet. An owner has to approve you first.**',
  'The message says **That email and password do not match. This sign-in is for StoreEase administrators only.**'
], '2027-01-03');
t('SMK-01', 'Every site opens', 'Anyone', 'Nothing. Use a Private window.', [
  'Open storeease.in, auth.storeease.in and admin.storeease.in, one after the other.',
  'Open the address of a shop that is live, and then one that is not live yet.',
  'Press F5 on each (a hard refresh: Ctrl and F5 together).'
], [
  'The homepage, the sign-in page and the admin sign-in page load with no error page and no blank screen.',
  'The live shop shows its products as before. The shop that is not live shows its “coming soon” page.',
  'Nothing changes after the refresh: you are not looking at an old copy of the site.'
], '2027-01-01');

t('SMK-02', 'Old things still work (a shop owner and a shopper)', 'Shop owner', 'A TEST shop that was live before the deploy, with a product, and its owner login.', [
  'Sign in at auth.storeease.in as the owner. Open **Products**, **Orders** and **Billing**.',
  'In another window open the shop, add a product to the cart and go as far as the checkout page (do not pay).',
  'Open **Settings** and look at the shop’s colours and logo.'
], [
  'The dashboard opens and every page shows its data, not an error message.',
  'The shop looks the way it did before (same colours, same design) and the checkout page opens.',
  'The colours and logo are the ones the shop had before: a shop that never chose a colour look is not changed.'
], '2027-01-01');

t('SMK-03', 'The admin portal opens and has the new parts', 'StoreEase admin', 'An admin login.', [
  'Sign in at admin.storeease.in. Open **Businesses** and a shop’s page.',
  'Open **Templates**.',
  'Open **Support** and scroll to the bottom.'
], [
  'The list loads and the shop’s page opens.',
  'The templates are listed. A template with a new version waiting shows it under **Waiting to be set up** (after the templates are released).',
  'The list of tickets loads (it may say “No tickets”), with **Who is told** under it. The menu has no **Setup access** any more.'
], '2027-01-01');

t('SMK-04', 'Sign-up asks for the Terms', 'Anyone', 'A new email address. Use a Private window.', [
  'Open the sign-up page (the sign-in page has a link) and look at the bottom of the form.',
  'Fill the form, leave the Terms box empty and press the button.'
], [
  'There is a box to agree to the Terms of Service and Privacy Policy, with links that open the real pages.',
  'It does not sign you up and says you must agree first.'
], '2027-01-01');

t('SMK-05', 'The owner can write to StoreEase, and the admin sees it', 'Shop owner and admin', 'A TEST shop (not a real customer) and its owner login, and an admin login.', [
  'As the owner open **Support**, press **New ticket**, write “Quick check” and open it.',
  'As the admin open **Support** and open that ticket.',
  'As the owner press **Close ticket**.'
], [
  'The ticket opens as a chat with your message in it.',
  'The ticket is in the list with the shop’s name and the text “Quick check”.',
  'The ticket is closed, and the admin’s **Open** list no longer shows it after a refresh.'
], '2027-01-07');

t('SMK-06', 'Nobody from StoreEase gets in without the owner’s yes', 'Shop owner and admin', 'A TEST shop with an open ticket, and a StoreEase person who may join shops.', [
  'As the admin open the shop’s page and ask for the person with the ticket’s number.',
  'As that person open **My shops**.',
  'As the owner open the ticket and press **Decline**.'
], [
  'The person is listed as **Waiting for the owner**. No staff seat is used.',
  'The shop is there, but there is no **Open shop** button.',
  'The ticket says you said no, and the person still cannot get in.'
], '2027-01-07');

t('SMK-07', 'Colour looks appear in the owner’s editor', 'Shop owner', 'The new template builds are released and published by the admin (TPL-20). A TEST shop on one of them, with a logo.', [
  'Open **Templates**, open the template the shop uses and look for a **Colours** section.',
  'Pick one of the looks on the cards and watch the preview.',
  'Press **Review** and **Publish**, then open the shop in another tab.'
], [
  'There is a **Colours** section with the brand colour, the designer’s looks and (later) the shop’s own looks.',
  'The preview changes to that look and the text stays easy to read.',
  'The live shop now has the chosen colours. (Undo it afterwards with **Go back** if this is a real shop.)'
], '2027-01-01');

t('SMK-08', 'The emails arrive', 'Shop owner and admin', 'The steps of SMK-05 and SMK-06, a mailbox for the owner and one for the team address (SUP-13).', [
  'When the owner opens the ticket, read the team’s mailbox.',
  'When the admin asks for a person, read the owner’s mailbox.'
], [
  'The team gets an email with the shop’s name and the ticket number, without the text of the message.',
  'The owner gets an email saying a StoreEase person is waiting for their approval, with a link to the ticket. It shows no password or secret.'
], '2027-01-07');

t('TPL-26', 'The three new designs: Rasoi, Libaas and Mela', 'Shop owner', 'A shop with at least eight products in three categories, some marked Featured. The three templates are on sale.', [
  'Open the template gallery. Try each of the three on your shop, on a computer and on a phone.',
  'In each one open the home page, the shop page, a product and the cart. Add a product with its Add button.',
  'Publish one and open the shop’s website.'
], [
  'Rasoi shows plates and a menu card with prices. Libaas shows tall arched photos and a lookbook. Mela shows a garland and gifts by budget.',
  'Everything can be read and pressed. Nothing is cut off and the page does not move sideways on a phone. A short message says the product was added.',
  'The website shows the design you published.'
], '2027-01-13');
t('TPL-27', 'The settings of the new designs', 'Shop owner', 'TPL-26 done. A few photos at hand.', [
  'In the editor change these one by one and look at the preview: what comes first on the home page, style of the headings, corners, shape of product photos, layout of the top banner.',
  'Add three photos to the top banner, two questions with answers, and a line above the header.',
  'Under Contact type a WhatsApp number of ten digits. Open the website on a phone and press the WhatsApp button.',
  'Under Cart type 999 for free delivery. Put a cheap product in the cart, then a second one.',
  'Rasoi: fill in when to order. Libaas: add two sizes. Mela: add two occasions, and change the first budget.'
], [
  'Every change shows in the preview at once and looks tidy.',
  'They appear. A block with nothing in it stays hidden.',
  'WhatsApp opens a chat with that number and a first sentence.',
  'The cart says how much more to buy, and then that delivery is free. The price itself does not change.',
  'The line is on the menu and on products. The sizes are a table on product pages. The occasions and the new budget are on the home page.'
], '2027-01-13');
t('TPL-25', 'Design and Parameters: the logo and the preview (owner)', 'Shop owner', 'A shop on a version with colour looks (TPL-21), a logo file (PNG, JPG or WebP) with several colours, and a second, different logo.', [
  'Open the template in **Templates**. Look at the left side and the preview.',
  'In **Parameters** press **Replace logo** (or **Upload a logo**) and choose the multi-colour logo.',
  'Watch **Design** and the preview while it uploads, then look at **Your brand colour**.',
  'Press the page buttons **Shop**, **Product**, **Cart** and **Page not found**, then **Tablet** and **Phone**.',
  'Upload the second logo.',
  'Open a version of a template that has no colour looks (an older one).'
], [
  'The left side has two sections, **Design** and **Parameters**, and the preview has page buttons and three sizes (the same as the admin’s).',
  'The logo is saved as the shop’s logo (you also see it in **Store settings**).',
  'A loader (the StoreEase switch trying to turn on) covers **Design** and the preview, then **Your brand colour** is the largest colour of the logo, the cards follow it and the preview shows the logo.',
  'Every page and size works.',
  'The looks follow the second logo’s colours the same way, with the loader again.',
  'A plain note says the version has no colour looks, so its colours cannot be changed here. Nothing breaks.'
], '2027-01-02');

t('TPL-28', 'All ten colours, and Custom (owner)', 'Shop owner', 'A shop in the template editor on a version with colour looks (TPL-21).', [
  'Press each look, also **Template’s own**, and read the ten colours under **Colours** every time.',
  'With a designer’s look on, change **Header bar**.',
  'Press another look, then press **Custom**.',
  'Name it `Festival` and press **Save look**. Press `Festival`, change **Buttons** and press **Update look**.',
  'Press `Festival`, change a colour, type the new name `Festival 2` and press **Save look**.',
  'Reload the page.'
], [
  'Every card is a small picture of a shop in its own colours; none is empty. The ten colours are always there, in four groups, and are those of the look that is on.',
  'The choice moves to **Custom** by itself and the preview follows.',
  'The colours you made under Custom come back.',
  'The first save makes a look. The second changes that same look: there is still one `Festival`, with the new button colour.',
  'Now there are two looks, and the first one did not change.',
  'The chosen colours and the saved looks are still there. A shop that already published `Festival` does not change until it publishes again.'
], '2027-01-14');

t('TPL-29', 'The settings and the preview scroll apart', 'Shop owner and admin', 'A computer with a normal window. The owner’s template editor, and an admin’s template preview (TPL-15).', [
  'Look at the shop in the preview on **Desktop**, **Tablet** and **Phone**.',
  'With the mouse over the settings on the left, scroll to the end.',
  'With the mouse over the preview, scroll down and up.',
  'Make the window smaller and larger. Then open the owner’s editor on a real phone.'
], [
  'The shop starts at the top left corner of its box and is not cut off or moved to the side.',
  'Only the settings move. The title, the publish button, the page buttons and the whole preview stay where they are.',
  'Only the shop inside the preview moves. The settings stay where they are.',
  'The two sides fit the window again. Only a very low window scrolls as a whole. On a phone the parts stand under each other.'
], '2027-01-14');

t('TPL-30', 'The admin tries any colour and keeps nothing', C_ADMIN, 'A template version with colour looks (TPL-15).', [
  'Open the preview and press a look, then change two of the ten colours.',
  'Look for a place to name or save the colours.',
  'Reload the page.'
], [
  'The choice moves to **Custom** and the preview follows.',
  'There is none.',
  'Everything is as it was at the start.'
], '2027-01-14');

t('TPL-31', 'When a design cannot be loaded', 'Anyone', 'A live shop. Chrome on a computer.', [
  'Press F12, open **Network**, right-click any row from `cdn` whose name is `template.js` and choose **Block request URL**. Reload the shop.',
  'Wait a few seconds, then take the block away and press **Try again**.'
], [
  'After a few tries the page says it could not load this store, with a **Try again** button. It does not stay empty.',
  'The shop opens.'
], '2027-01-15');

t('TPL-32', 'The preview has the shape of a real screen', 'Shop owner and admin', 'A computer. The owner’s template editor, and an admin’s template preview (TPL-15).', [
  'Press **Desktop**, **Tablet** and **Phone**, one after another.',
  'On each one make the browser window wider, narrower and lower.',
  'Scroll inside the preview.'
], [
  'Desktop is a wide screen (16:9), Tablet an upright one (3:4), Phone a tall narrow one (9:16).',
  'The preview gets bigger or smaller but keeps its shape, and the whole screen stays visible. The empty space is at its sides or below it.',
  'The shop scrolls inside the screen, as on a real device.'
], '2027-01-16');

t('TPL-33', 'Try well-known logos (admin)', C_ADMIN, 'An admin’s template preview (TPL-15) of a version with colour looks.', [
  'Open the preview and look at the top of the sample shop.',
  'Under **Parameters**, go to **Or try a well-known logo** and press **Amul**, then **Dabur**, then **Paytm**.',
  'Look at **Your brand colour** each time.',
  'Pick a look other than **Template’s own**, then press two more logos.',
  'Leave the page and open it again.'
], [
  'A logo is already there, beside the shop’s name.',
  'Every brand shows its real logo. The one you press replaces the logo in the sample shop.',
  'It is the largest colour of the logo (Amul red, Dabur green, Paytm dark blue), and the small shops under **Pick a look** follow it. There is no row of colour circles to choose from.',
  'The whole sample shop changes colour with each logo.',
  'Nothing was saved: the page opens as it did the first time.'
], '2027-01-17');

t('TPL-34', 'The logo stays visible on every header', 'Shop owner', 'A shop on version 1.1.0 or newer of Rasoi, Libaas or Mela, and a colourful PNG logo with a see-through background.', [
  'In the template editor, under **Parameters**, upload the logo (also if the shop had one before).',
  'Under **Design** pick the look whose header has your brand colour (Full colour, Festive border or Fairground).',
  'Pick the dark look, then a white one, then **Template’s own**.',
  'Change the **Header** colour to one very close to the logo’s own colour.',
  'Publish, and open the shop on a phone and on a computer.',
  'Upload a logo that has its own white or coloured background, and pick the look with the coloured header again.'
], [
  'On the coloured header the logo sits on a small white patch with rounded corners and is easy to see.',
  'On a white header there is no patch. On a dark one there is a patch only when much of the logo is dark.',
  'The patch appears by itself. Nothing asks about it and there is no setting.',
  'The published shop looks the same as the preview, on both screens. The logo does not overlap the shop’s name or the menu.',
  'A logo with its own background never gets a patch.'
], '2027-01-18');

t('UIX-01', 'Loaders: storefront and everything else', 'Anyone', 'A slow connection helps: in Chrome press F12, open the **Network** tab and choose **Slow 4G**. Use a Private window. A live shop, the dashboard and admin logins.', [
  'Open a live shop’s address and reload (Ctrl and F5). Watch the screen before the shop appears.',
  'Open the dashboard (or auth.storeease.in and sign in). Watch the screen before the dashboard appears.',
  'In the dashboard open **Products**, then **Templates**, then **Settings**, one after another.',
  'Open admin.storeease.in and sign in. Watch the screen.',
  'Turn off the slow connection.'
], [
  'A simple green circle turns on a white screen until the shop appears. There is no blank white page and no grey blocks.',
  'The StoreEase switch (green with a dark knob) tries to turn on, moving a little and falling back. When the dashboard is ready the knob slides over, the switch turns on and the page fades in.',
  'Moving between pages shows the same switch briefly if a page has to load; lists that load their data still show their quiet placeholders.',
  'The admin portal does the same as the dashboard.',
  'Nothing is stuck: every screen ends on the real page.'
], '2027-01-02');

t('UIX-02', 'Scrollbars look like StoreEase', 'Anyone', 'A page with a long list or long page, and a small box that scrolls (for example a long dialog or the Roles page). Chrome or Edge.', [
  'Scroll the page and look at the bar on the right edge. Do the same on a shop, the dashboard and the admin portal.',
  'Move the mouse over a bar.',
  'Look at a scrolling box inside a page (a dialog or a table that scrolls sideways).'
], [
  'The bars are slim and round, in a soft tone of the page’s own text colour, not the grey Windows bars.',
  'The bar under the mouse turns StoreEase green.',
  'The small boxes use the same bars. A shop with a dark template has bars that still show on its dark page.'
], '2027-01-02');

t('EML-01', 'Order emails', 'Shopper and shop owner', 'An order flow (SHP-05, ORD-02, ORD-03).', [
  'Tick off the emails as you go: shopper confirmation, confirmed, shipped, cancelled by the shop, and the owner’s new-order email.',
  'In **Settings** switch off order emails to customers and place another order.'
], [
  'Each email arrives once, from a StoreEase address, with the shop’s name and the right order details; replying goes to the shop.',
  'With the setting off the shopper gets none of the order emails.',
  'Delivered orders do not email the shopper.'
]);

t('EML-02', 'Account emails', 'Shop owner', 'The flows ACC-01, ACC-03, ACC-06, ACC-08, STF-02.', [
  'For each flow confirm an email arrives: verification code, password reset, email change, staff invitation.'
], [
  'Each email arrives within a couple of minutes, explains what to do and its link or code works once.',
  'If an email never arrives check the spam folder, then write down the time and mark the test Blocked.'
]);

t('SEC-01', 'You cannot read another shop’s data', 'Shop owner of shop A, with shop B available', 'Two shops with orders. Open an order of B in shop B’s dashboard and note its address.', [
  'Log in to shop A’s dashboard.',
  'Change the order number or id in the address bar to one of shop B’s.',
  'Do the same with a product and a customer.'
], [
  'You are shown “not found”, never the other shop’s data.'
]);

t('SEC-02', 'Pages need a login', 'Anyone', 'A Private window with nobody logged in.', [
  'Open `https://<your shop>.storeease.in/dashboard/orders`.',
  'Open `https://admin.storeease.in/businesses`.',
  'Open a shopper page such as `.../account/orders` on a shop website.'
], [
  'Each takes you to a login page. No data is shown.'
]);

t('SEC-03', 'A shopper cannot use the dashboard', 'Shopper', 'A shopper who has ordered.', [
  'Try to log in to `https://auth.storeease.in` with the shopper’s email.'
], [
  'It does not work: shoppers have no dashboard account.'
]);

t('SEC-04', 'A shopper sees only their own orders', 'Two shoppers', 'Two shoppers each with an order in the same shop.', [
  'As shopper 1 open an order and copy its web address.',
  'Log in as shopper 2 and open that address.'
], [
  'Shopper 2 sees “not found”, not shopper 1’s order.'
]);

t('MOB-01', 'The shop on a phone', 'Shopper', 'A phone (or the browser narrowed to phone width).', [
  'Walk through SHP-01 to SHP-05 on the phone.'
], [
  'Nothing is cut off or overlapping, buttons are large enough to press, you never need to scroll sideways.'
]);

t('MOB-02', 'The dashboard on a phone', 'Shop owner', 'A phone.', [
  'Log in. Open Orders, Products, Settings and Billing.',
  'Open the menu.'
], [
  'Every page is usable on a small screen and the menu opens and closes.'
]);

t('MOB-03', 'Keyboard only', 'Anyone', 'A computer with a keyboard. Do not touch the mouse.', [
  'On the login page press the Tab key repeatedly, then Enter on the log in button.',
  'Repeat on the shop’s checkout.'
], [
  'You can always see which item is selected, reach every control in a sensible order and press it with Enter or Space.'
]);

t('ADM-17', 'Free months for a shop with no plan', C_ADMIN, 'A new TEST shop that has never paid. Keep it for ADM-19.', [
  'On the business page choose **Add free months**. Press **Give free months** straight away.',
  'Choose 2 months and the plan **Chai**. Read the line with the date.',
  'Type a reason and press **Give free months**.',
  'Look at the subscription, the billing log, the invoices and the email.',
  'As the owner, open Billing, then publish the shop.'
], [
  'Without a plan and a reason it is refused. The line says “Free until” a date two months from today, then the monthly price.',
  'The business shows an active Chai plan with “Free months until” that date. The billing log has your reason.',
  'No invoice and no payment is made, and there are no Welcome Days.',
  'The owner gets an email with the date, the price afterwards and a note about changing plans.',
  'The owner can publish. Billing shows “Runs until” and “Free months”, and says a bigger plan ends the free days.'
], '2026-12-16');

t('ADM-18', 'Free months on a running plan', C_ADMIN, 'A TEST shop with a paid plan. Write down its paid-until date.', [
  'Choose **Add free months**, 1 month, a reason. Give it.',
  'Look at the paid-until date and the price.'
], [
  'No plan is asked for: it goes on the running one.',
  'The date moves one month later than the old date. Plan and price do not change.'
], '2026-12-16');

t('ADM-19', 'Paying or changing plan during free months', C_ADMIN, 'The shop from ADM-17, still in its free time, and a first-purchase coupon (ADM-10).', [
  'Choose **Record a payment**, plan **Full Thali**. Read the warning, then close without recording.',
  'Now choose the plan **Chai** and **Yearly**. Read the preview.',
  'Apply the coupon and record the payment.',
  'Look at the dates on the subscription.'
], [
  'For Full Thali a warning says how many free days would be dropped, and a box must be ticked.',
  'For Chai yearly there is no warning: the preview says the paid period starts when the free months end.',
  'The coupon is accepted, because this is the first purchase.',
  'The paid year starts on the free-until date, not today.'
], '2026-12-16');

t('BIL-10', 'A shop owner sees free months', 'Shop owner', 'Your shop was given free months (ADM-17).', [
  'Open **Billing**.',
  'Look at the plan card, and the note above the plan cards.',
  'Press **Cancel subscription**, read the box, then close it without cancelling.'
], [
  'The plan card shows until when the free months run.',
  'A note says that moving to a bigger plan ends the free days that are left.',
  'Cancelling during free time gives no refund.'
], '2026-12-16');

t('BIL-11', 'Pay for a plan online', 'Shop owner', 'A test site with online payment set up (test money only). Read **Testing payments** near the top of this page first. A new verified shop with no plan, and a first-purchase coupon (made by the admin in ADM-10).', [
  'Open **Billing**. Under **Plans**, choose **Monthly**, and press **Subscribe** on the **Chai** card.',
  'Type a wrong coupon and press **Apply**.',
  'Type the right coupon and press **Apply**. Read the box, then press **Back**.',
  'Press **Subscribe** again, then **Pay**. In Razorpay’s window, pay with the test card from **Testing payments** and choose **Success**.',
  'Wait for the message, then look at the plan card, the invoices and your email.',
  'Do it again on another new shop, but in Razorpay’s window choose the **Failure** option (see **Testing payments**). Then, on a third new shop, press **Pay** and close the window without paying.'
], [
  'The wrong coupon is refused with a message.',
  'The box shows the price, the coupon, what you pay today, and what is taken automatically later and when.',
  'When you press **Pay** the box stays on screen with a loader, and Razorpay’s window opens over it.',
  'After paying, the same box says **Payment successful** and that your plan is active until a date (or that it is waiting for Razorpay; refresh after a few minutes).',
  'The plan is active, an **Auto-pay** box appears, one invoice is listed and a receipt email arrives.',
  'After the failed payment the box says **The payment failed**, with Razorpay’s reason, and that your plan was not changed. **Try again** takes you back to the amounts; with no failed attempt, closing Razorpay says **Payment not completed**.'
], '2026-12-18');

t('BIL-12', 'Turn on auto-pay for a plan already paid', 'Shop owner', 'Online payment set up. Read **Testing payments** near the top of this page first. A shop with a paid plan recorded by the admin, or with free months (ADM-17).', [
  'Open **Billing**. On your own plan’s card, find the button **Turn on auto-pay**.',
  'Press it, read the box, press **Approve auto-pay** and approve in Razorpay’s window.'
], [
  'The box says nothing is paid today, and the date of the first automatic payment is the date your plan is paid until.',
  'An **Auto-pay** box appears. No new invoice is made. Razorpay may take a few rupees and return them.'
], '2026-12-17');

t('BIL-13', 'Turn auto-pay off', 'Shop owner', 'A shop with auto-pay on (BIL-11).', [
  'In the **Auto-pay** box press **Turn off auto-pay**, then **Keep auto-pay**.',
  'Press **Turn off auto-pay** again, then **Turn it off**.'
], [
  '**Keep auto-pay** changes nothing.',
  'After turning it off the plan stays paid until the same date, nothing is refunded, and your plan’s card offers **Turn on auto-pay** again.'
], '2026-12-17');

t('BIL-14', 'Upgrade your plan from the plan cards', 'Shop owner', 'A test site with online payment set up (test money only). Read **Testing payments** near the top of this page first. A shop that paid for Chai monthly online (BIL-11), with auto-pay on.', [
  'Open **Billing**. Look at the **Plans** section: the Monthly / 6 months / Yearly switch, and the buttons on the cards.',
  'Choose **Yearly**. Your own plan’s card should now say **Upgrade**. Press it.',
  'Read the box: the price, the unused value of your current plan taken off, and what you pay today. Then press **Pay**, and pay in Razorpay’s window with the test details.',
  'Wait for the message, then look at the plan card, the **Auto-pay** box and the invoices.'
], [
  'Your own plan and period shows **Your plan** (or **Turn on auto-pay**) and cannot be pressed as an upgrade; other periods show **Upgrade**.',
  'The box shows an amount taken off for the unused days, and says the new plan starts today and the full amount is taken automatically every year.',
  'The plan is active for one year from today, there are two invoices, and the Auto-pay box shows the yearly amount. Only one auto-pay exists in the Razorpay test dashboard (the old one is cancelled).'
], '2026-12-18');

t('BIL-15', 'Move to a cheaper plan at the end of the period', 'Shop owner', 'A test site with online payment set up. Read **Testing payments** near the top of this page first. A shop on Full Thali (ask the admin to record it, ADM-10) with a paid period still running.', [
  'Open **Billing**. Under **Plans**, choose **Monthly** and press **Downgrade** on the **Chai** card.',
  'Read the box, then press **Choose and set up auto-pay**. Read the next screen and press **Approve auto-pay**; approve in Razorpay’s window.',
  'Look at the **Next period** box and the plan card. Press **Undo** in the **Next period** box.',
  'Do it again (press **Downgrade**, choose and approve). In the Razorpay test dashboard press **Charge this now** on the new subscription, choosing success, and in the admin press **Check with Razorpay** on the shop (ADM-20).'
], [
  'The first box says you keep your plan until the paid date and that nothing is charged or refunded now.',
  'The second screen says nothing is due today and gives the first automatic payment at the cheaper price on the paid-until date.',
  'The shop stays on Full Thali until the paid date. The **Next period** box says when you move to Chai. **Undo** removes it and turns auto-pay off.',
  'After the charge the shop is on Chai, the paid-until date moves on by one month, and there is a new invoice. If the shop has more products or staff than Chai allows, the **Choose what stays** box appears.'
], '2026-12-18');

t('BIL-16', 'Plan cards without online payment', 'Shop owner', 'A site where online payment is NOT set up, and a shop with no plan.', [
  'Open **Billing** and look at the buttons on the plan cards.',
  'Press the **Email us to start** button.'
], [
  'The cards show **Email us to start** instead of Subscribe. The plan that is not on sale yet shows **Coming soon** and cannot be pressed.',
  'Your email program opens, addressed to the StoreEase support email.'
], '2026-12-18');

t('BIL-17', 'A failed auto-pay payment: email, banner and Pay now', 'Shop owner', 'A TEST shop with auto-pay on (BIL-11) and a login to the Razorpay test dashboard. Read **Testing payments** near the top of this page first. The shop owner’s email can be read in the test inbox.', [
  'In the Razorpay test dashboard open **Subscriptions**, find the shop’s subscription (the notes show the shop’s business number, see **Testing payments**), press **Charge this now** and choose **Failure**.',
  'Wait a minute, then open any dashboard page and read the banner. Read the email.',
  'Press **Pay now** in the banner and pay with the test method.',
  'Look at the Billing page and the Auto-pay box.'
], [
  'One email says the payment did not go through and will be tried again (or, if Razorpay gave up, that you must pay by a date). Pressing the same button again does not send a second email.',
  'A banner shows on every page: “Your last auto-pay payment didn’t go through” (or “Auto-pay stopped after a failed payment” with the date).',
  'The payment box opens for your own plan. After paying, the plan is paid for one more period and the old auto-pay is cancelled.',
  'The banner is gone. The plan card offers **Turn on auto-pay** so a new approval can start from the next renewal date.'
], '2026-12-20');

t('BIL-18', 'Auto-pay removed in a UPI app', 'Shop owner', 'A TEST shop with auto-pay on (BIL-11) and a login to the Razorpay test dashboard. Read **Testing payments** near the top of this page first.', [
  'To act like an owner removing auto-pay in their UPI app: in the Razorpay test dashboard open **Subscriptions**, find the shop’s subscription (see **Testing payments**) and press **Cancel**.',
  'Wait a minute, then open any dashboard page of the shop and read the banner. Read the email.',
  'Press **Turn on auto-pay** in the banner and approve it.'
], [
  'Razorpay shows the subscription as cancelled.',
  'One email and a banner say auto-pay was removed, nothing was charged, and the plan stays active until the date shown. Refreshing the page does not send a second email.',
  'The Auto-pay box shows it on again and the banner is gone.'
], '2026-12-20');

t('BIL-19', 'Pay for a service online', 'Shop owner', 'A TEST site with online payment set up (BIL-11) and a shop on Full Thali. Read **Testing payments** near the top of this page first. A fixed service bought (BIL-08) and a quote of ₹12,000 accepted (ADM-12 sends it, the owner accepts it). A coupon for services that takes 50% off (the admin makes it in ADM-10 or ADM-12).', [
  'Open the store setup order. Type the coupon, press **Apply**, then press **Pay** and pay with the test method.',
  'Close the browser tab on the payment page right after paying, then open **Billing** again and open the order.',
  'Open the ₹12,000 order. Press **Pay** and pay the first half with the test method. Look at the order.',
  'Press **Pay** again on the same order and pay the rest. Open **Invoices**.',
  'Press **Pay**, then close Razorpay’s window without paying.'
], [
  'The coupon line shows what it takes off, and the button shows the amount to pay (with GST if GST is on). The order becomes **Paid** and an invoice and receipt email arrive.',
  'The order is **Paid** even though the page was closed, because Razorpay told StoreEase: within seconds on the dev site, within a minute at most. It is not paid twice and one invoice exists.',
  'The button says the first half (₹6,000). After paying, the order shows ₹6,000 paid and the second half as due.',
  'The second payment is the rest. There are two invoices, “first half” and “second half”, and nothing is left to pay.',
  'The page says nothing was charged and the order stays unpaid.'
], '2026-12-21');

t('BIL-20', 'A free service with a coupon', 'Shop owner', 'A TEST site with online payment set up. A coupon for services that takes 100% off (ADM-10 or ADM-12). A fixed service just bought (BIL-08).', [
  'Open the order, type the coupon, press **Apply**, then press **Use this coupon**.'
], [
  'No Razorpay window opens. The order is **Paid** at once, with an invoice for ₹0, and the coupon cannot be used again by this shop.'
], '2026-12-21');

t('ADM-21', 'Money paid online that does not fit the order', C_ADMIN, 'A TEST site with online payment set up, and a shop with an accepted service order not yet paid. Two browsers or one normal and one private window: one logged in as the shop owner, one as the admin. Read **Testing payments** near the top of this page first.', [
  'As the owner press **Pay** on the order and, in Razorpay’s window, stop before paying (leave it open).',
  'As the admin record the whole payment by hand on the same order.',
  'As the owner finish paying in Razorpay’s window.',
  'As the admin open the order (**Services**, then the order).'
], [
  'The order is already paid by hand.',
  'The owner is told we could not match the payment and will contact them.',
  'A red box, **Online payments that could not be applied**, lists the amount, the date, why and the Razorpay payment number. The order still shows only the one payment and one invoice. Refund the extra payment in the Razorpay dashboard.'
], '2026-12-21');

t('BIL-22', 'A large payment: is UPI still offered above ₹15,000?', 'Shop owner', 'A TEST site with online payment set up. The admin has made a TEST plan, or a service, whose first payment is above ₹15,000 (for example a yearly price of ₹16,000 in the plan catalogue, ADM-09). A new shop to buy it with. '+'Read **Testing payments** near the top of this page first. This test only records what Razorpay shows; both outcomes are useful.', [
  'As the owner open **Billing**, choose the big plan with **Yearly**, press **Subscribe** and read the amounts.',
  'Press **Pay** and look at which payment methods Razorpay’s window offers. Take a screenshot.',
  'Pay with the test card and choose **Success**. Then look at the Billing page and the invoices.',
  'Write down: was UPI offered or not, and any message Razorpay showed.'
], [
  'The box shows an amount above ₹15,000 today and the automatic amount later.',
  'The window opens. If UPI is missing, or Razorpay says the amount is too high for UPI, that is something we need to know: it is not a failure of this test.',
  'The plan is active, one invoice is listed and a receipt email arrives.',
  'Your comment says whether UPI was offered. Mark the test **Pass** if the payment worked; add the UPI answer as a comment either way.'
], '2026-12-23');

t('BIL-23', 'A payment that works after a failed one', 'Shop owner', 'A TEST shop with auto-pay on (BIL-11) and a login to the Razorpay test dashboard. Read **Testing payments** near the top of this page first. Do BIL-17 first: it leaves the shop with a failed auto-pay payment and the banner showing.', [
  'In the Razorpay test dashboard open **Subscriptions**, find the shop’s subscription and press **Charge this now** again, choosing **Failure** until Razorpay says it has stopped (the shop’s admin page says “Razorpay has stopped trying” after **Check with Razorpay**).',
  'Press **Charge this now** once more, choosing **Success**. Wait a minute, press **Check with Razorpay** in the admin, then look at the banner on the owner’s Billing page.',
  'As the owner press **Pay now** in the banner and pay with the test card (**Success**).',
  'Write down exactly what the Razorpay dashboard shows for the subscription after step 2 (for example “Halted”), the admin’s Auto-pay box and the banner.'
], [
  'After the last failure the admin’s Auto-pay box says Razorpay has stopped trying, and the owner’s banner says auto-pay stopped after a failed payment.',
  'Known open question: a success after “stopped” may not bring the auto-pay back. Whatever happens (back on, or still stopped), the banner and the admin box must agree with what Razorpay shows. A banner that disagrees with Razorpay is a Fail.',
  'The plan is paid for one more period, the banner goes away and no second email is sent.',
  'Your comment holds the three things you saw, in words. This helps us decide if StoreEase should recover the auto-pay itself.'
], '2026-12-23');

t('ADM-24', 'Edit and publish the Terms, the Privacy Policy and the FAQs', C_ADMIN, 'Logged in to the admin. Nothing in the Pages screen has been published yet (if something has, take it down first with **Take it down**). Have a second browser tab open on the public pages of the StoreEase website: `https://storeease.in/terms`, `/privacy` and `/faqs`. A change you make in the admin shows there within about one minute: if a page still shows the old text after you refresh, wait a minute and refresh again before you report it.', [
  'Open **Pages**. On the **Terms of Service** tab read the text that is already there (a first draft; the parts in [square brackets] are not decided). Then open the public Terms page in your other tab.',
  'Change the title to “TEST Terms”, add the line **bold words** and a line that reads <b>not bold</b> at the end, and press **Save as a new version**. Look at the preview on the right while you type. Refresh the public Terms page.',
  'In **Saved versions** press **Publish** next to your new version and confirm. Refresh the public Terms page.',
  'Press **Edit from this** on the old version, change one word, and **Save as a new version**. Refresh the public Terms page, then publish the old version (version 1) again and refresh once more.',
  'Open the **Privacy Policy** tab and do the same: save and publish a version. Then press **Take it down** and confirm. Refresh the public Privacy page.',
  'Open the **FAQs** tab. Add a question: group “TEST”, any question and answer, leave **Shown** off. Refresh the public FAQs page. Then tick **Shown** and refresh again.',
  'Press **Up** or **Down** on a shown question and refresh the public FAQs page. Press **Edit**, change the answer, then press **Delete** on your TEST question and confirm.'
], [
  'The Terms are saved as version 1 and are not public: the public page says it is not available yet.',
  'A new version appears in the list, the preview shows the bold words in bold and the `<b>not bold</b>` line exactly as typed (never as bold). The public page still says it is not available.',
  'The version is marked **Public**. The public page now shows “TEST Terms” with the version number and today’s date, and the words are bold, with the `<b>` line shown as plain text.',
  'Saving does not change the public page. After you publish version 1 the public page shows the original text again. Every saved version stays in the list.',
  'The Privacy page appears on the public address after you publish and shows “not available yet” again after you take it down. The versions are still in the list.',
  'The hidden question is not on the public page. After **Shown** is ticked it appears under its group name, and its answer opens when you press the question.',
  'The order on the public page follows the order in the admin. The edited answer shows after a refresh. The deleted question is gone from both.'
], '2026-12-24');

t('ADM-20', 'Auto-pay seen from the admin', C_ADMIN, 'A TEST shop with auto-pay on (BIL-11), and a login to the Razorpay test dashboard. Read **Testing payments** near the top of this page first.', [
  'Open the shop’s page. Find the **Auto-pay** box. Above the **Check with Razorpay** button read the short explanation (it says when to use the button and that it never charges anyone), then press the button.',
  'In the Razorpay test dashboard open **Subscriptions**, find the shop’s subscription (see **Testing payments**), press **Charge this now** and choose **Success**. Back in the admin press **Check with Razorpay** again.',
  'Press **Record a payment**, choose the same plan and read the preview. Close without recording.',
  'Press **Add free months**, give 1 month, and look at the **Auto-pay** box.',
  'After a forced failed charge (BIL-17) look at the **Auto-pay** box.'
], [
  'Above the button a short note explains that Razorpay normally tells us by itself, when to press the button, and that it never charges anyone.',
  'The box shows the amount, how often and the next date.',
  'After the successful charge the paid-until date moves on by one period, and there is a new invoice and receipt.',
  'The payment preview warns that recording it turns auto-pay off.',
  'After free months the box says auto-pay is off, and the owner is asked to approve again.',
  'After a failed charge the box says whether Razorpay will try again or has stopped (BIL-17).'
], '2026-12-17');

t('ADM-25', 'Plan versions and which shops are on them', C_ADMIN, 'Logged in to the admin of a TEST site. A new test plan that is on sale (**Plans and prices** → **New plan**, price 299, switch **On sale** on). Two TEST shops with no paid plan.', [
  'On the first shop’s page press **Record a payment**, choose your test plan, **Monthly**, and record it.',
  'Read the plan line on that shop’s page.',
  'In **Plans and prices** press **Set a new price** on your test plan, enter 399, press **Save price** and confirm.',
  'Record a monthly payment for the first shop again (a renewal), then for the second shop.',
  'Press **Edit plan** on your test plan and scroll to **Versions**.'
], [
  'The shop’s plan line shows your plan with **v1**, and the **Upgrade plan** button is greyed out.',
  'The plan card now says **Version v2**.',
  'The first shop kept ₹299 and is still v1; the second pays ₹399 and is v2.',
  'The list shows v2 (newest, ₹399) with 1 shop and v1 (₹299) with 1 shop. Older versions can be scrolled to when there are many.',
  'On the first shop’s page the button now says **Upgrade to v2**.'
], '2026-12-28');

t('ADM-26', 'Upgrade one shop to the newest version', C_ADMIN, 'Do ADM-25 first: your first test shop is on v1 (₹299) and the plan is on v2 (₹399). You can read the shop owner’s email in the test inbox, and log in to that shop.', [
  'On the first shop’s page press **Upgrade to v2**. Try to pick a day less than 30 days away. Then keep the day offered and press **Email the owner**.',
  'Read the email to the shop owner, then log in to that shop and open **Billing**.',
  'In the admin record a monthly payment (a renewal) for the shop. Read the amount.',
  'Press **Take back the upgrade** and confirm. Read the new email and open the shop’s **Billing** again.',
  'In **Plans and prices** change only the description of your test plan (confirm the new version). On the second shop’s page press the upgrade button.'
], [
  'An earlier day cannot be used.',
  'The email gives the old amount (₹299), the new one (₹399) and the renewal date it starts from, which is never inside the time already paid. Billing shows the same in a notice.',
  'A renewal that starts before that date still costs ₹299.',
  'A second email says the price is not changing, the notice is gone, and the button says **Upgrade to …** again.',
  'For the second shop the box says the amount stays the same; it moves to the newest version at once and no email is sent.'
], '2026-12-28');

t('BIL-24', 'Auto-pay when a shop is upgraded to a new price', 'Shop owner', 'A TEST site with online payment set up, a test plan on sale, and a TEST shop with auto-pay on for it (BIL-11). The admin then sets a higher price on the plan and presses **Upgrade to …** on your shop’s page (ADM-26). The renewal is at least 30 days away, so for step 2 ask a developer to set the move date to today and the paid-until date to three days from now on the TEST site, or note the step as waiting.', [
  'Read the email about the new price and open **Billing**.',
  'After the developer has changed the dates, wait 15 minutes, then read your email and open **Billing**.',
  'Press **Turn on auto-pay** and approve it.'
], [
  'The first email and the notice say auto-pay will be turned off a few days before the renewal.',
  'A second email says auto-pay is off and asks you to approve the new amount by the renewal date. Nothing was charged.',
  'The approval screen shows nothing to pay today and the new amount from the renewal date.'
], '2026-12-28');
