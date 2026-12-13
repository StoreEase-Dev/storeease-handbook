/* Tests: orders, shopping, returns, customers, staff. See tests-core.js for how to add one. */
var B_SHOP = 'You need a published shop with at least two products in stock, a payment method switched on (SET-04), and a second email address for the shopper.';

t('SHP-01', 'Browse the shop', 'Shopper', B_SHOP, [
  'In a Private window open the shop address (for example `https://testbakery1.storeease.in`).',
  'Look at the home page, then open the shop page that lists all products.',
  'Open a category. Use the search box with part of a product name.',
  'Open the About page, then the Privacy and Terms pages.'
], [
  'Products show with a photo, name and price in rupees.',
  'Category and search narrow the list correctly; a search with no match says nothing was found (not an error).',
  'The About, Privacy and Terms pages open and have text.'
]);

t('SHP-02', 'A product page', 'Shopper', B_SHOP, [
  'Open one product.',
  'Look at the photos (click through them), price, description and the stock sign.',
  'Look for ratings.'
], [
  'You see photos, price, description and an **in stock** sign (or “out of stock”). You NEVER see how many are in stock.',
  'Ratings show as stars only (no written reviews). A product with no ratings says so.'
]);

t('SHP-03', 'The cart', 'Shopper', B_SHOP, [
  'Add a product to the cart. Add a second product. Add the first again.',
  'Open the cart. Change a quantity, then remove one product.',
  'Refresh the page. Close the tab and open the shop again in the same window.'
], [
  'The cart total is right and shown in rupees.',
  'The cart is still there after a refresh and after reopening (it is remembered by this browser).',
  'A cart made on one shop does not appear on another shop.'
]);

t('SHP-04', 'Shopper login with an emailed code', 'Shopper', B_SHOP + ' Use an email address that has never been used in this shop.', [
  'With something in the cart press the button to check out. You are asked to log in.',
  'Read the small line that says your details are saved with StoreEase and work in any StoreEase shop.',
  'Type your email and ask for a code.',
  'Type a wrong code, then the right code from your email.'
], [
  'You are asked to log in before you can buy. There is no password for shoppers.',
  'A wrong code shows a clear message. The right code logs you in and returns you to checkout with your cart intact.',
  'The consent line is visible.'
]);

t('SHP-05', 'Place an order paying cash on delivery', 'Shopper', B_SHOP + ' Cash on delivery is switched on and it is the only method.', [
  'Log in (SHP-04), go to checkout.',
  'Fill the name, phone and full delivery address. Read the note about how you will pay.',
  'Press **Place order** once. Do not press it twice.',
  'Look at the confirmation page and your email.'
], [
  'The page says there is no online payment: you pay the shop yourself.',
  'You land on a confirmation page with an order number. An email with the same details arrives.',
  'Exactly one order exists (check **My orders**). The shop owner receives a “new order” email.'
]);

t('SHP-06', 'Place an order paying by UPI', 'Shopper', B_SHOP + ' UPI is switched on with a UPI ID.', [
  'Go to checkout and choose **Pay to my UPI**. Place the order.',
  'Look at the payment panel: the amount, the QR code and the payment link.',
  'Press “I’ve paid” (you do not need to pay for real).',
  'Open **My orders** and the order.'
], [
  'The panel shows the exact order total and the shop’s UPI name.',
  'After “I’ve paid” the order says the payment is waiting for the shop to confirm. It does NOT say paid.',
  'If you also have cash on delivery switched on, checkout lets you pick which one.'
]);

t('SHP-07', 'Checkout checks', 'Shopper', B_SHOP, [
  'Go to checkout and leave the address empty. Press **Place order**.',
  'Type a phone number with 5 digits.',
  'Place a valid order but press the button twice very fast.'
], [
  'Missing or wrong details are explained next to each field and no order is created.',
  'A fast double press still gives only one order.'
]);

t('SHP-08', 'My orders and cancelling', 'Shopper', 'An order placed in SHP-05, still **pending**.', [
  'Open **My orders** and the order. Press **Cancel** and confirm.',
  'Place another order. Ask the owner to confirm it (ORD-02). Open it again as the shopper.'
], [
  'A pending order can be cancelled; it shows as cancelled and the stock comes back (check the product in the dashboard).',
  'Once the shop has confirmed it, the shopper can no longer cancel it.',
  'Every status change sends the shopper an email, except “delivered”.'
]);

t('SHP-09', 'Saved addresses', 'Shopper', 'A logged-in shopper.', [
  'Open **Account** then **Addresses**. Add an address, edit it, add a second, delete one.',
  'Start a new checkout.'
], [
  'The saved addresses can be chosen at checkout.',
  'The account page repeats the line saying your details work in any StoreEase shop.'
]);

t('SHP-10', 'Rate a product', 'Shopper', 'An order of that product that the shop has marked **delivered** (ORD-02).', [
  'Open the product page logged in as that shopper. Give 4 stars.',
  'Change it to 5. Then remove your rating.',
  'Log in as a different shopper who never bought the product and look for the rating control.'
], [
  'A buyer of a delivered order can give, change and remove a star rating.',
  'Someone who has not received the product cannot rate it.',
  'The product’s average and count update.'
]);

t('SHP-11', 'The order confirmation link', 'Shopper', 'The confirmation email of an order.', [
  'Open the link in the email while logged OUT (use a Private window).',
  'If the order was by UPI and unpaid, look at what the page offers.'
], [
  'The confirmation page opens and shows the order (no login needed to read it).',
  'For an unpaid UPI order a logged-out visitor is offered to log in rather than a button that marks it paid.'
]);

t('SHP-12', 'Shop that is not live, closed or unknown', 'Shopper', 'A second shop you can unpublish and an admin who can suspend it (ADM-07).', [
  'Open the address of a shop that is not published yet.',
  'Open the address of a shop the admin has suspended.',
  'Open an address that no shop uses (for example `https://thisshopdoesnotexist.storeease.in`).'
], [
  'Each case shows its own friendly page (coming soon, closed, not a shop yet). Never a blank page or an ugly error.'
]);

t('SHP-13', 'GST at checkout and on the invoice', 'Shopper and shop owner', 'A published shop with GST on and **Exclude GST** (SET-08), and a product priced ₹250.', [
  'As the shopper browse the shop, put 2 of the product in the cart and go to checkout with a Maharashtra address.',
  'Place the order, open it under **Account → Orders**, and download the invoice. As the owner open the same order and download it too.',
  'Change the shop to **Include GST** and place another order, this time with a Karnataka address.'
], [
  'Under the shop’s pages and the cart a line says prices exclude GST. Checkout shows items ₹500, GST ₹90 and **To pay ₹590**.',
  'The order, the confirmation email and both invoices show ₹590 with CGST ₹45 and SGST ₹45. A UPI payment asks for ₹590.',
  'The new order totals ₹500 with the GST inside it, and the first order is unchanged.'
], '2026-12-14');

t('RET-09', 'Refund of an order with GST added', 'Shop owner', 'A delivered order from SHP-13 with GST added on top, and a returnable product.', [
  'As the shopper ask to return one item. As the owner approve it, receive it and open the refund step.'
], [
  'The most you can refund is the item price plus its GST (₹295 for a ₹250 item).'
], '2026-12-14');

t('SHP-14', 'Download an invoice for any order', 'Shopper and shop owner', 'A shop with GST off, and a cash-on-delivery order from SHP-05.', [
  'As the shopper open **Account → Orders**, open the order and press **Download invoice**. As the owner do the same from the order.',
  'Mark the order delivered (ORD-02) and download it again. Then cancel a different order and open it.'
], [
  'A PDF opens with the shop’s name, the items, the total and the delivery address, and no GST lines.',
  'Before the money is collected it says it is to be paid in cash; after delivery it says PAID.',
  'A cancelled order has no download button.'
], '2026-12-14');

t('ORD-01', 'A new order arrives', 'Shop owner', 'An order placed in SHP-05.', [
  'Check the shop owner’s inbox for a new-order email.',
  'Open **Orders** in the dashboard and find it. Open the order.'
], [
  'The email arrives. The order is at the top of the list with its status **pending**.',
  'The order shows the shopper’s name, phone, email, address, the items, prices and the total.'
]);

t('ORD-02', 'Move an order step by step', 'Shop owner', 'A pending order.', [
  'Open the order and press the button that confirms it.',
  'Then mark it **shipped**, then **delivered**.',
  'Try to find a way to jump from pending straight to delivered.',
  'Check the shopper’s inbox after each step.'
], [
  'The status moves one step at a time. There is no way to skip a step.',
  'The shopper gets an email for confirmed and shipped (not for delivered).',
  'The order page keeps a history of the changes.'
]);

t('ORD-03', 'The shop cancels an order', 'Shop owner', 'A pending order and a confirmed order.', [
  'Open the pending order and cancel it, giving a reason if asked.',
  'Do the same with the confirmed order.',
  'Try to cancel a shipped order.'
], [
  'Pending and confirmed orders can be cancelled; the shopper gets an email; the stock goes back up.',
  'A shipped order cannot be cancelled by this button.'
]);

t('ORD-04', 'Confirm a UPI payment', 'Shop owner', 'A UPI order where the shopper pressed “I’ve paid” (SHP-06).', [
  'Open **Orders** and the tab **Payment to confirm**.',
  'Open the order and confirm that you received the money.',
  'Look at the order list pills.'
], [
  'The order is listed in the **Payment to confirm** tab, big and easy to find.',
  'After you confirm, it shows **Paid** and leaves that tab.',
  'An order is only ever “paid” because the shop said so, never because the shopper pressed a button.'
]);

t('ORD-05', 'Cash on delivery becomes paid on delivery', 'Shop owner', 'A cash-on-delivery order.', [
  'Move it through confirmed, shipped and delivered.',
  'Look at its payment pill.'
], [
  'Before delivery it says unpaid, COD. After you mark it delivered it says **Paid**.'
]);

t('ORD-06', 'A paid UPI order is cancelled', 'Shop owner', 'A UPI order marked paid (ORD-04).', [
  'Cancel the order (ORD-03).',
  'Look at the order list and the order.'
], [
  'A **Refund due** pill shows: the shop must pay the money back itself (StoreEase never moves money).'
]);

t('ORD-07', 'Find an order', 'Shop owner', 'At least three orders.', [
  'Use the status tabs, the search box (part of a customer name or an order number) and the date filter.',
  'Search for something that does not exist.'
], [
  'The list narrows correctly each time. A search with no match shows an “empty” message, not an error.'
]);

t('RET-01', 'Allow returns on a product', 'Shop owner', 'A product.', [
  'Follow CAT-07 to switch **Returnable** and **Replaceable** on for one product. Keep a second product with both off.',
  'Set the windows to 7 days (SET-05).'
], [
  'The two products now behave differently in RET-02.'
]);

t('RET-02', 'The shopper sees return options', 'Shopper', 'A delivered order with both products (ORD-02).', [
  'Open **My orders** and the delivered order.',
  'Look for “Return or replace items”.',
  'Also open an order that is NOT delivered yet.'
], [
  'The delivered order lists which items can be returned or replaced and the last day to ask.',
  'The product that was not switched on is not offered.',
  'An order that is not delivered shows no return option.'
]);

t('RET-03', 'Ask for a return', 'Shopper', 'RET-02 done.', [
  'Press the button to start a request. Choose **Return**, tick the item, pick a reason.',
  'Add 1 to 5 photos (try 6 too). Type refund details: a UPI ID or a bank account.',
  'Read the review page and send.',
  'Open **My returns**.'
], [
  'The wizard goes step by step. A sixth photo is refused.',
  'The request shows in **My returns** as requested, and you get a confirmation email.',
  'The shop’s dashboard shows it under **Returns**, needing action.'
]);

t('RET-04', 'The shop approves, receives and refunds', 'Shop owner and shopper', 'A requested return (RET-03).', [
  'In **Returns** open the request. Look at the reason, the photos and the refund details.',
  'Approve it with instructions for the shopper.',
  'Later mark the items **received** and choose to put them back into stock.',
  'Record the refund: how you paid, the amount and a reference.',
  'After each step check the shopper’s email and **My returns**.'
], [
  'Every step sends the shopper an email and adds a line to the timeline.',
  'Received items with “back to stock” raise the product’s stock.',
  'StoreEase moves no money: you record that you paid. The shopper sees the refund as recorded.'
]);

t('RET-05', 'The shop rejects a request', 'Shop owner and shopper', 'A requested return.', [
  'Open it and reject it, writing a reason.',
  'Look at the shopper’s view.'
], [
  'The shopper sees the rejection with your reason and gets an email. Nothing else can be done on that request.'
]);

t('RET-06', 'A replacement', 'Shop owner and shopper', 'A delivered order of a replaceable product.', [
  'As the shopper ask for a **Replacement**.',
  'As the shop approve it, then mark it **shipped**.',
  'Try it again with a product that has stock 0.'
], [
  'Marking shipped takes one piece out of stock. With stock 0 the shop is told it is out of stock and cannot ship.',
  'The shopper is emailed at each step.'
]);

t('RET-07', 'The shopper changes their mind', 'Shopper', 'A requested return the shop has not answered.', [
  'Open the request and press **Withdraw**.',
  'Try to withdraw one the shop has already approved.',
  'On a refunded request press “I haven’t received my refund”.'
], [
  'Withdrawing works only before the shop decides.',
  'The refund complaint tells the shop and shows on the request.'
]);

t('RET-08', 'Staff who can only view returns', 'Shop owner and one staff member', 'A role with Returns set to **View only** and a staff member with it (STF-01, STF-02).', [
  'Log in as that staff member and open a return that has bank details.',
  'Try to approve it.'
], [
  'The account number is masked (only the last 4 digits show).',
  'The staff member cannot approve, reject or refund.'
]);

t('CUS-01', 'The customer list', 'Shop owner', 'Some shoppers have ordered, one has only logged in.', [
  'Open **Customers**.',
  'Search by name or email.',
  'Open one customer.'
], [
  'Only people who have ordered in this shop are listed. The shopper who only logged in is not.',
  'The detail shows their orders here and the addresses used on those orders, never their saved address book and never orders from other shops.'
]);

t('CUS-02', 'Private notes on a customer', 'Shop owner', 'A customer.', [
  'Open a customer and write a staff note. Save.',
  'As that shopper, look through your account pages and orders.'
], [
  'The note is saved for your team.',
  'The shopper can never see it anywhere.'
]);

t('CUS-03', 'Block and unblock a customer', 'Shop owner and shopper', 'A customer.', [
  'Block the customer.',
  'As that shopper try to log in and place an order.',
  'Look at the orders they already placed.',
  'Unblock them and try again.'
], [
  'A blocked shopper cannot log in or order. Orders already placed stay as they were.',
  'After unblocking they can log in and order again.'
]);

t('CUS-04', 'Export the customer list', 'Shop owner', 'Several customers, one with a name that starts with `=` (for example `=1+1`).', [
  'Press the button that exports customers. Open the file in your spreadsheet program.',
  'Look at the row with the odd name.'
], [
  'The file opens and has the right columns.',
  'The odd name is shown as plain text, not calculated (so a spreadsheet cannot be tricked into running a formula).'
]);

t('STF-01', 'Create a role', 'Shop owner', 'Logged in as the owner.', [
  'Open **Staff & roles**, then roles. Create a role called `Shop assistant`.',
  'Set orders to **View and change**, catalogue to **View only**, record sales to **Record sales (needs approval)**, everything else to **No access**.',
  'Save and reopen it.'
], [
  'The role is saved with exactly those levels.'
]);

t('STF-02', 'Invite a staff member', 'Shop owner and the new staff member', 'A role (STF-01) and a second email address.', [
  'Under **Staff** add a person with that email, a name and the role.',
  'Open the invitation email as that person and press the link. Set a password.',
  'Log in at `https://dashboard.storeease.in/login`.'
], [
  'The invitation email arrives and the link lets them choose a password; it cannot be used twice.',
  'The staff member sees only the menu items their role allows.'
]);

t('STF-03', 'Staff cannot use what they were not given', 'Staff member', 'The staff member from STF-02.', [
  'In the address bar type the address of a page they should not see, for example `.../dashboard/settings` or `.../dashboard/staff`.',
  'Try to change a product (they only have view).'
], [
  'The pages for areas without access show a clear “no access” message. Staff & roles and Billing are always owner-only.',
  'A view-only person cannot edit products.'
]);

t('STF-04', 'A person with no role sees nothing', 'Shop owner and staff member', 'A staff member whose role you remove (edit the person and choose no role).', [
  'Log in as them.'
], [
  'They can log in but see no areas at all.'
]);

t('STF-05', 'Deactivate and reactivate staff', 'Shop owner', 'A staff member.', [
  'Deactivate the person. Try to log in as them.',
  'Reactivate and try again.'
], [
  'A deactivated person cannot log in (and an open session stops working). After reactivation they can.'
]);

t('STF-06', 'Edit a person who has not accepted yet', 'Shop owner', 'An invitation not yet accepted, and one that is.', [
  'Edit the name and email of the pending person.',
  'Try to edit the name or email of the person who has accepted.'
], [
  'The pending invitation can be corrected (a new invitation goes to the new address).',
  'An accepted person’s name and email are theirs: you cannot change them.'
]);
