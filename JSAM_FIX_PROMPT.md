You are working inside:
~/Desktop/jsam-collections-site

Use this bigger Aab mirror only as local reference:
~/Desktop/aabcollection-mirror/int.aabcollection.com

Do not open VS Code.
Do not mirror again.
Do not overwrite JSAM blindly.
Do not restore Aab branding, Aab domains, Shopify checkout, cart, account, payment, analytics, monorail, web-pixels, PageFly, myshopify, or tracking integrations.

Goal:
Make JSAM Collections work locally like a proper static ecommerce-style website using:
python3 -m http.server 8090

Main issue:
Many links currently go to home page, #, or #contact. Product/category/menu/footer links must work like a real local static website.

Tasks:
1. Inspect the reference mirror:
   ~/Desktop/aabcollection-mirror/int.aabcollection.com/products
   ~/Desktop/aabcollection-mirror/int.aabcollection.com/collections
   ~/Desktop/aabcollection-mirror/int.aabcollection.com/pages
   ~/Desktop/aabcollection-mirror/int.aabcollection.com/blogs
   ~/Desktop/aabcollection-mirror/int.aabcollection.com/policies
   ~/Desktop/aabcollection-mirror/cdn.shopify.com
   ~/Desktop/aabcollection-mirror/int.aabcollection.com/cdn

2. Repair/create these JSAM local pages:
   index.html
   new-arrivals.html
   clothing.html
   hijabs.html
   mens.html
   journal.html
   about.html
   contact.html
   size-guide.html
   care-repair.html
   shipping.html
   returns.html
   privacy-policy.html
   terms.html

3. Fix header links:
   Logo → index.html
   New Arrivals → new-arrivals.html
   Clothing → clothing.html
   Hijabs → hijabs.html
   Mens → mens.html
   Journal → journal.html

4. Fix footer links locally:
   Our story → about.html
   Visit Us / Contact → contact.html
   Journal → journal.html
   Size Guide → size-guide.html
   Care & Repair → care-repair.html
   Shipping → shipping.html
   Returns → returns.html
   Privacy Policy → privacy-policy.html
   Terms → terms.html

5. Product cards/images/buttons must link to local product pages under products/.
   Do not leave product links as # or home page.

6. Create at least these product pages:
   products/modal-hijab.html
   products/tie-back-hijab.html
   products/kaftan.html
   products/maxi-dress.html
   products/abaya.html
   products/co-ord-set.html
   products/everyday-dress.html
   products/resort-abaya.html

7. Each product page must include:
   - product image
   - JSAM product title
   - INR price between ₹999 and ₹4,999
   - short product description
   - size/fit note
   - care note
   - Enquire on WhatsApp button: https://wa.me/919700312465
   - Email us link: mailto:khanshahbazahmed412@gmail.com
   - back link to collection page

8. Replace cart/account/checkout/payment actions with safe JSAM enquiry actions:
   WhatsApp: https://wa.me/919700312465
   Email: mailto:khanshahbazahmed412@gmail.com
   Contact page: contact.html

9. About:
   Create a proper about page and homepage about block with:
   “JSAM Collections is a Hyderabad-based modest fashion brand offering elegant wardrobe essentials, hijabs, abayas, dresses, and everyday pieces designed for comfort, confidence, and timeless style.”

10. Replace the Aab/storefront about image with original JSAM asset:
    assets/jsam-about-storefront.svg

11. Keep all visible prices INR only, from ₹999 to ₹4,999.
    No $, £, €, AED, USD, GBP.

12. Keep visual design close to the current premium layout.

13. Remove all public/frontend references to:
    Aab, AAB, aab, aabcollection, int.aabcollection.com, aab-int.myshopify.com, myshopify, ShopifyAnalytics, shopify_pay, checkout-web, checkout, cart.js, customer/account, wallet, accelerated_checkout, monorail, web-pixels, PageFly, pagefly, analytics, tracking, payment scripts.

Final checks must be clean:
grep -Rni "Aab\|AAB\|aab\|aabcollection\|aab-int\|int.aabcollection\|myshopify\|ShopifyAnalytics\|shopify_pay\|monorail\|web-pixels\|pagefly\|PageFly" . --exclude-dir=.git --exclude-dir=node_modules --exclude="*.zip"

grep -Rni "\$[0-9]\|£[0-9]\|€[0-9]\|AED\|USD\|GBP" . --exclude-dir=.git --exclude-dir=node_modules --exclude="*.zip"

grep -Rni "checkout\|cart.js\|customer/account\|wallet\|accelerated_checkout\|myshopify" . --exclude-dir=.git --exclude-dir=node_modules --exclude="*.zip"

Verify:
python3 -m http.server 8090

Test these URLs:
http://localhost:8090/
http://localhost:8090/new-arrivals.html
http://localhost:8090/clothing.html
http://localhost:8090/hijabs.html
http://localhost:8090/mens.html
http://localhost:8090/journal.html
http://localhost:8090/about.html
http://localhost:8090/contact.html
At least 5 product pages.

Final report:
- files changed
- pages created
- product pages created
- links fixed
- assets copied/replaced
- Aab/Shopify integrations removed
- local test result
