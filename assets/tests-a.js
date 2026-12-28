/* Tests: sign up, settings, catalogue, stock. See tests-core.js for how to add one. */
var A_OWNER = 'Shop owner', A_NEW = 'You need an email address you can open (see Device setup). Use a new address for each new shop.';

t('ACC-01', 'Create a new shop (sign up)', A_OWNER, A_NEW, [
  'Open a Private window and go to `https://auth.storeease.in/signup`.',
  'Type your **name**, a **10-digit mobile number** (Indian number), a **business name** (start it with TEST so nobody mistakes it for a real shop), and a **shop link** (small letters and numbers only, for example `testbakery1`). Watch the line under the shop link: it shows the final address, `testbakery1.storeease.in`.',
  'Type your **email**, a **password** (at least 8 characters, mix letters and numbers) and the same password again in **Confirm password**.',
  'Press the button that creates the shop.'
], [
  'You land inside the dashboard. The Home page shows a checklist for a new shop.',
  'The first checklist step is **Verify your email**; the later steps (product, look, plan, publish) are shown as locked.',
  'A verification email arrives in your inbox within a minute or two.'
]);

t('ACC-02', 'Sign-up form refuses bad input', A_OWNER, 'Open the sign-up page again in a new Private window.', [
  'Leave everything empty and press the create button.',
  'Fill the form but make **Confirm password** different from **Password**.',
  'Type a mobile number with only 9 digits, then one with letters.',
  'In **shop link** type capital letters, a space, then a symbol such as `!` and `_`.',
  'In **shop link** type the link of the shop you made in ACC-01 (already taken).',
  'In **Email** type `abc` with no @.'
], [
  'Every wrong field shows a clear message next to it, in plain words. Nothing is created.',
  'The taken shop link is refused with a message saying so.',
  'No error page, no blank page, no crash at any step.'
]);

t('ACC-03', 'Verify your email with the code', A_OWNER, 'A shop from ACC-01 that is not verified yet.', [
  'Log in to the dashboard. On Home, find **Verify your email**.',
  'Type a wrong 6-digit number and press the confirm button.',
  'Press the resend button right away.',
  'Open your email, find the newest message with the 6-digit code and type it in.'
], [
  'The wrong code shows a clear message such as “That code isn’t right. Check the email and try again.” and you can try again (only 5 tries).',
  'The resend button is greyed out with a countdown of about 60 seconds and cannot be pressed twice quickly.',
  'The right code marks the email as verified. The locked checklist steps open up.'
]);

t('ACC-04', 'Things locked until the email is verified', A_OWNER, 'A brand-new shop whose email is NOT verified (make a second one, do not verify it).', [
  'Log in and open **Settings**, **Products** and try to add a product, and try to publish.',
  'Open the other pages (Orders, Customers, Billing, your profile).'
], [
  'Pressing a locked button shows a banner asking you to verify your email first.',
  'Reading pages (Orders, Customers, Billing, profile) still opens normally.'
]);

t('ACC-05', 'Log out and log in again', A_OWNER, 'A verified shop.', [
  'Open the profile menu in the dashboard and press **Log out**.',
  'Go to `https://auth.storeease.in/login`. Type the right email and a **wrong** password. Press log in.',
  'Now type the right password.'
], [
  'After logging out you cannot open any dashboard page by going “Back”: you are sent to the login page.',
  'The wrong password shows one clear message (it does not say which of email or password was wrong).',
  'The right password takes you straight into the shop’s dashboard (or, if you own several shops, to a list to choose from).'
]);

t('ACC-06', 'Forgot password', A_OWNER, 'A verified shop and its email inbox.', [
  'On the login page press **Forgot password**. Type the shop’s email. Send.',
  'Open the email and press the link in it.',
  'Type a new password twice and save.',
  'Try to log in with the OLD password, then with the NEW one.',
  'Try the email link a second time.'
], [
  'The page says “check your email” even if you typed an email that has no account (it never reveals who has an account).',
  'The old password stops working; the new one works.',
  'The link cannot be used twice: it shows a “link no longer works” page with a way to ask for a new one.'
]);

t('ACC-07', 'Edit your profile and change your password', A_OWNER, 'Logged in.', [
  'Open **Profile** from the profile menu.',
  'Change your name and your mobile number and save.',
  'Open a second browser (or a Private window) and log in to the same account there too.',
  'Back in the first window change your password: type the current password, the new one twice.',
  'Go to the second window and press any link in the dashboard.'
], [
  'Name and mobile number are saved and show after a refresh.',
  'A wrong current password is refused.',
  'After the password change the second window is signed out (it asks you to log in again).'
]);

t('ACC-08', 'Change your sign-in email', A_OWNER, 'Logged in. A second email address you can open.', [
  'On **Profile** choose to change your sign-in email. Type the new address and your current password.',
  'Open the NEW address’s inbox and press the confirm link in the email.',
  'Log in using the new address.'
], [
  'Nothing changes until you press the link in the email.',
  'After confirming you are signed out everywhere and must log in again.',
  'The old address no longer works as a login; the new one does.'
]);

t('ACC-09', 'Own more than one shop', A_OWNER, 'Logged in with a verified shop.', [
  'Open the account page `https://auth.storeease.in/businesses` (or the profile menu’s switch option).',
  'Choose to add another business. Give it a different business name and shop link.',
  'Switch between the two shops.'
], [
  'The second shop is created under the same login with its own products, orders and customers.',
  'Switching shows each shop’s own data and nothing from the other.'
]);

t('ACC-10', 'Staying signed in', A_OWNER, 'Logged in to a shop in a normal (not private) window.', [
  'Close the browser tab (not only the page: close the tab).',
  'Open a new tab and go to `https://auth.storeease.in/login`.'
], [
  'You are taken straight back to your shop’s dashboard without typing anything.',
  'After you log out, opening the login page shows the login form again.'
]);

t('ACC-12', 'Accept the Terms again when they change', 'Shop owner', 'A shop you can log in to as its owner, and the admin portal. Terms are published (ADM-24). You can use a second shop owner who signed up before the Terms were published, or one who has accepted an older version.', [
  'Log in to the dashboard as the owner. Look at what covers the page.',
  'Without ticking anything press **Accept and continue**.',
  'Press Escape, then click on the dark area outside the box.',
  'Press **Terms of Service** and **Privacy Policy** in the box. Then tick the box and press **Accept and continue**.',
  'Reload the page.',
  'In the admin portal, publish a new version of the Terms (ADM-24). Back in the dashboard, reload the page.',
  'Before accepting, with the box open, let the admin publish yet another version. Then tick the box and press **Accept and continue**.',
  'Log in as a staff member of the same shop (STF-02) while the box would be due for the owner.'
], [
  'A box titled “Please accept our Terms of Service” covers the dashboard. (If the owner already accepted the published version, nothing appears: that is expected.)',
  'The box stays and a red message asks you to tick the box.',
  'The box stays: it cannot be closed without accepting.',
  'The two links open the pages on the StoreEase website in new tabs. The box goes away and the dashboard works.',
  'The box does not come back.',
  'The box comes back the next time the page loads, and goes away once accepted.',
  'A message says the Terms were updated just now and the tick is taken back. Tick again and accept: the box goes away.',
  'The staff member never sees the box.'
], '2026-12-29');
t('ACC-13', 'An owner stays signed in', 'Shop owner', 'A TEST shop you own, a phone and a computer. If you can, an account that owns two shops.', [
  'On the phone sign in as the owner. Close the browser fully (also swipe it away from the open apps), then open the shop’s dashboard again.',
  'Do the same again the next day.',
  'On the computer sign in with the same account. If it owns two shops, open the second one there.',
  'On the computer press your initial at the top right, then **Log out everywhere**. Wait 15 minutes, then reload the dashboard on the phone.'
], [
  'You are still signed in. Nothing is asked.',
  'Still signed in. An owner is asked for the password again only after 90 days.',
  'Both devices are signed in at the same time.',
  'The phone asks you to sign in, and so does the second shop.'
], '2027-01-10');

t('ACC-11', 'Accept the Terms when signing up', 'Shop owner', 'The admin has published the Terms and the Privacy Policy (ADM-24). Use a private window and an email address that has never signed up.', [
  'Open the sign-up page (the dashboard address, then /signup). Look below the password boxes.',
  'Fill in every box correctly but leave the tick box empty. Press **Create my store**.',
  'Press **Terms of Service** and **Privacy Policy** in the tick line. Each opens in a new tab on the StoreEase website (storeease.in/terms and storeease.in/privacy). Read the version number at the top of the Terms.',
  'Close those tabs, tick the box and press **Create my store**.',
  'Now the admin publishes a new version of the Terms (ADM-24). In a second private window open the sign-up page, fill it in and tick the box, but do not press the button yet. Let the admin publish another new version of the Terms, then press **Create my store**.',
  'At the bottom of the login page look for the small links **Terms**, **Privacy** and **FAQs** and press each. Then scroll to the bottom of the StoreEase website (storeease.in) and look for the same three links.'
], [
  'A tick box says “I agree to the Terms of Service and the Privacy Policy”. (If the Terms are not published there is no tick box and signing up works without it: that is expected.)',
  'The shop is not created. A red message under the tick box says to accept the Terms and the Privacy Policy.',
  'The pages open on storeease.in and show the published text and its version and date.',
  'The shop is created and you are taken to your dashboard.',
  'You are told the Terms were updated and asked to read them again. The tick box is empty again and no shop was created. After you tick it, signing up works.',
  'Each link opens its page on storeease.in, from the login page and from the website footer.'
], '2026-12-24');

t('SET-01', 'Shop name, about text and contact phone', A_OWNER, 'A verified shop.', [
  'Open **Settings**.',
  'Change the business name, write a few lines in the about text, and type a 10-digit contact phone.',
  'Save, then refresh the page.',
  'Try a contact phone with 8 digits or letters.'
], [
  'The values are still there after refreshing.',
  'A bad phone number is refused with a message.',
  'The shop name you typed shows in the dashboard header.'
]);

t('SET-02', 'Upload a logo', A_OWNER, 'A small picture file (PNG, JPG or WebP) on your device.', [
  'In **Settings** find the logo area and choose your picture.',
  'Wait for it to finish uploading, then save.',
  'Look at the left side of the dashboard.',
  'Try to upload a document (a PDF or a Word file) instead.'
], [
  'The logo appears in the dashboard sidebar with the words “powered by StoreEase” under it.',
  'The shop website shows the logo too (check once the shop is published, SET-06).',
  'A file that is not a picture is refused with a message.'
]);

t('SET-03', 'Store settings: details, font and Save settings', A_OWNER, 'A verified shop.', [
  'Open **Settings** and look at the whole page.',
  'Change the store name and pick a font from the list.',
  'Press **Save settings**, then refresh.',
  'Type an invalid contact email such as `abc`.'
], [
  'The page has no template picker, no colour pickers and no preview: a note says the design is in **Templates** (colours are the template’s own settings, see TPL-19).',
  'The **Save settings** button is off until something changes. After saving, the choices are still there.',
  'The invalid email is refused with a message beside the field.'
], '2026-12-20');

t('SET-04', 'Payment methods: Cash on delivery and UPI', A_OWNER, 'A verified shop. Any UPI ID such as `testshop@upi` (it does not need to exist for this test).', [
  'In **Settings** open **Payments**.',
  'Switch **Cash on delivery** on and **Pay to my UPI** on. Leave the UPI ID empty and save.',
  'Type a UPI ID and a name shown to customers. Save.',
  'Press the ₹1 test QR button and look at what it shows.',
  'Switch BOTH methods off and save.'
], [
  'UPI without an ID is refused.',
  'With an ID the QR code appears and describes a payment of ₹1.',
  'Switching both methods off is refused: a shop must keep at least one.'
]);

t('SET-05', 'Return and replacement windows', A_OWNER, 'A verified shop.', [
  'In **Settings** find **Returns and replacements**.',
  'Set the return window to 10 days and the replacement window to 5 days. Save.',
  'Try 0, then 61, then a letter.'
], [
  '10 and 5 are saved.',
  '0 and 61 are refused (only 1 to 60 days are allowed), a letter is refused.'
]);

t('SET-06', 'Go live: publishing needs a paid plan', A_OWNER, 'A verified shop with at least one product (CAT-02) and NO plan yet. An admin must be ready to record a payment (ADM-04).', [
  'Open the shop’s address (for example `https://testbakery1.storeease.in`) in a Private window.',
  'In **Settings** look at the **Your store is not live yet** box and press **Open my store to shoppers**.',
  'Ask the admin to record a payment for your shop (ADM-04), then refresh the dashboard and press **Open my store to shoppers** again.',
  'Open the shop address again in the Private window.'
], [
  'Before publishing, the shop address shows a friendly “coming soon” page, not products.',
  'With no plan the button is locked and the box says a plan is needed, with a link to Billing.',
  'After a payment is recorded, the button works, the box says **Your store is live** and the shop address shows your products.'
]);

t('SET-07', 'Take the shop offline again', A_OWNER, 'A published shop.', [
  'In **Settings** press **Take store offline** and confirm.',
  'Reload the shop address in a Private window.',
  'Press **Open my store to shoppers**.'
], [
  'While unpublished the public address shows the “coming soon” page again.',
  'Nothing is deleted: products and orders are all still in the dashboard.',
  'Publishing brings the shop back at once.'
]);

t('SET-08', 'GST settings of the shop', A_OWNER, 'A verified shop, and a staff login for the same shop.', [
  'As the owner open **Settings** and find **GST**. Tick **Charge GST** and press **Save GST settings** with the boxes empty.',
  'Fill the registered name, address and GSTIN `27AABCU9603R1ZX`, choose **Exclude GST**, and save.',
  'Sign in as the staff member and open Settings. Sign in as another shop’s owner and open Settings.'
], [
  'Missing details are refused with a message. With everything filled in it saves.',
  'Staff do not see the GST section. The other shop’s GST settings are its own and unchanged.'
], '2026-12-14');

t('CAT-01', 'Create categories', A_OWNER, 'A verified shop.', [
  'Open **Products** then **Categories**. Add a category named `Cakes`.',
  'Add another named `cakes` (small letters).',
  'Rename `Cakes` to `Birthday cakes`. Then delete a category that has no products.'
], [
  'Cakes is created. The second, differing only by capitals, is refused as already used.',
  'The rename shows; the delete removes it from the list.'
]);

t('CAT-02', 'Add a product with photos', A_OWNER, 'Two small pictures on your device. A category from CAT-01.', [
  'Open **Products** and press the button to add a product.',
  'Type a name, a price in rupees (for example `250`), a description, pick the category and type a stock number (for example `5`).',
  'Save, then upload both pictures to the product.',
  'Publish the shop (SET-06) and open the shop address. Find the product.'
], [
  'The product is saved and appears in the list. The price is shown in rupees correctly (₹250, not 25000 or 2.5).',
  'Both photos show on the product page. The shop page shows an “in stock” sign but never shows the exact stock number.',
  'The product has its own address that starts with `/p/` followed by words made from its name.'
]);

t('CAT-03', 'Edit a product', A_OWNER, 'A product from CAT-02.', [
  'Open the product, change the price and the description, save.',
  'Rename the product and save.',
  'Look at the product’s address on the shop before and after the rename.'
], [
  'The new price and description show in the dashboard and on the shop after a refresh.',
  'The product’s web address does NOT change when the name changes (old links keep working).'
]);

t('CAT-04', 'Product photos: reorder, describe, delete', A_OWNER, 'A product with two photos.', [
  'Open the product’s photos. Move the second photo up so it is first.',
  'Type a short description (alt text) for the first photo.',
  'Delete the second photo (confirm when asked).',
  'Try to upload a PDF as a photo.'
], [
  'The first photo on the product page of the shop is the one you put first.',
  'The deleted photo is gone from the dashboard and the shop.',
  'A non-picture file is refused with a message.'
]);

t('CAT-05', 'Delete a product', A_OWNER, 'A product that has never been ordered, and another that has.', [
  'Delete the product that was never ordered (confirm when asked).',
  'Try the same with the one that has orders.',
  'Check the shop website for both.'
], [
  'The deleted product is gone from the shop.',
  'The system either keeps old orders intact with the product’s details, or explains why it cannot delete: in both cases past orders still show what was bought.'
]);

t('CAT-06', 'Import products from a CSV file', A_OWNER, 'Excel or Google Sheets on your device.', [
  'Open **Products**, then **Import**. Press the button to download the template file.',
  'Open the file in your spreadsheet program. Fill in three products (keep the first row of titles). Save as CSV.',
  'Upload your file. Read the check result before confirming.',
  'Now change one price to the word `abc` and upload again.'
], [
  'The good file shows how many products will be added and, after you confirm, they appear in the product list with their categories.',
  'The bad file is refused and lists every problem by line number, and adds nothing.'
]);

t('CAT-07', 'Return and replacement switches on a product', A_OWNER, 'A product.', [
  'Open a product. Find the switches for returns and replacements (both off by default).',
  'Switch **Returnable** on and save. Open the product on the shop website.',
  'Switch it off again.'
], [
  'The default for a new product is: not returnable, not replaceable.',
  'The setting is remembered. (Its effect on a shopper is tested in RET-02.)'
]);

t('CAT-08', 'Plan limits when adding products', A_OWNER, 'Ask the admin to set the lowest plan’s product limit very low (for example 3) in the Plans page and tell you when it is done. Put it back afterwards.', [
  'On a shop on that plan, add products until you reach the limit.',
  'Try to add one more.'
], [
  'The extra product is refused with a message saying the plan’s product limit was reached and suggesting a bigger plan.',
  'Products you already have are not removed or hidden by this.'
]);

t('INV-01', 'Stock goes down when an order is placed', A_OWNER, 'A published shop and a product with stock 5. Also do the shopper steps in SHP-05.', [
  'Note the product’s stock in the dashboard (5).',
  'As a shopper, order 2 of that product.',
  'Look at the product’s stock in the dashboard again.'
], [
  'Stock is now 3 without anyone touching it.',
  'The Stock changes page shows a line for that order.'
]);

t('INV-02', 'Not enough stock', 'Shopper (and owner to check)', 'A product with stock 1.', [
  'As a shopper put 2 of it in the cart and go to checkout.',
  'Try to place the order.'
], [
  'The order is refused with a clear message that names the product and says only 1 is left.',
  'No order is created and the stock is still 1.'
]);

t('INV-03', 'Change stock yourself', A_OWNER, 'A product with stock 3.', [
  'Open **Inventory**, then **Stock**. Choose the product and add 10 (a restock).',
  'Then remove 2 as a write-off, giving a reason.',
  'Open the product’s stock history.'
], [
  'Stock becomes 13, then 11.',
  'Every change is a separate line with the type, amount, who did it and when. Old lines can never be edited.'
]);

t('INV-04', 'Record a sale made outside the website', A_OWNER, 'A shop on the top plan (Full Thali, which includes full inventory). Another shop on the lowest plan for step 4.', [
  'Open **Inventory**, **Sales**, and choose to record a sale. Pick the channel (for example WhatsApp), the product and a quantity of 1. Save.',
  'Check the product’s stock and the sales list.',
  'On the shop with the lowest plan, open the same page.'
], [
  'The sale appears in the list and the product’s stock drops by 1.',
  'On the lowest plan the page explains that this feature needs a higher plan, and offers to see the plans.'
]);

t('INV-05', 'Your own sales channels', A_OWNER, 'A top-plan shop.', [
  'Open **Inventory**, **Channels**. Add a channel named `Diwali stall`.',
  'Record a sale (INV-04) using this new channel.'
], [
  'The channel exists and can be chosen when recording a sale.'
]);

t('INV-06', 'A staff member records a sale that needs approval', 'Shop owner and one staff member', 'A top-plan shop. A role whose “record sales” level is “Record sales (needs approval)” and a staff member with it (see STF-01 and STF-02).', [
  'Log in as the staff member and record a sale.',
  'Log in as the owner. Open the sales list and find it waiting for approval.',
  'Approve it. Then record another as the staff member and **reject** it.'
], [
  'Stock does not change until the owner approves.',
  'After approving, stock drops. After rejecting, nothing changes and the rejection shows in the list.'
]);
