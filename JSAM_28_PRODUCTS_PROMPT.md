You are working inside ~/Desktop/jsam-collections-site.

Use this larger local Aab mirror only as reference:
~/Desktop/aabcollection-mirror/int.aabcollection.com

Goal:
Each JSAM collection/category page must have at least 28 products.

Pages to expand:
1. new-arrivals.html — minimum 28 products
2. clothing.html — minimum 28 products
3. hijabs.html — minimum 28 products
4. mens.html — minimum 28 products
5. homepage featured/trending/new arrivals sections — minimum 20 products total

Important:
Do not mirror again.
Do not restore Aab branding.
Do not restore Aab domains.
Do not restore Shopify checkout, cart, account, payment, analytics, monorail, web-pixels, PageFly, myshopify, or tracking.
Keep the site fully static and enquiry-based.

Reference folders:
~/Desktop/aabcollection-mirror/int.aabcollection.com/products
~/Desktop/aabcollection-mirror/int.aabcollection.com/collections
~/Desktop/aabcollection-mirror/int.aabcollection.com/cdn/shop/files

Tasks:
1. Inspect all available product pages and images from the reference mirror.
2. Build a larger JSAM product catalog.
3. Create enough local product pages under products/ so every collection page has at least 28 clickable products.
4. Product cards must link to real local product pages, never #, never homepage fallback, never old Aab URLs.
5. Product pages must include:
   - product image
   - JSAM product title
   - INR price between ₹999 and ₹4,999
   - short description
   - size/fit note
   - care note
   - WhatsApp enquiry button: https://wa.me/919700312465
   - Email enquiry link: mailto:khanshahbazahmed412@gmail.com
   - back link to the related collection page

Product rules:
- Rewrite product names for JSAM Collections.
- No Aab names, Aab text, Aab URLs, or Aab metadata.
- Skip images with visible Aab logos/text.
- Use the best available modest-fashion images.
- Reuse products across pages only if needed, but each page must show 28 cards.
- Prefer unique products per page where assets exist.
- Keep prices natural:
  Hijabs/accessories: ₹999–₹1,799
  Tops/everyday pieces: ₹1,499–₹2,499
  Dresses/kaftans/sets/abayas: ₹2,499–₹4,999

Layout:
- Keep current premium card grid design.
- Keep spacing, typography, header, footer, and responsive layout.
- Add pagination or “More styles” section only if needed, but all 28 products should be visible on the page.
- Do not make the page look crowded; use clean 4-column desktop, 2-column tablet, 1-column mobile if needed.

Final checks must be clean:
grep -Rni "Aab\|AAB\|aab\|aabcollection\|aab-int\|int.aabcollection\|myshopify\|ShopifyAnalytics\|shopify_pay\|monorail\|web-pixels\|pagefly\|PageFly" . --exclude-dir=.git --exclude-dir=node_modules --exclude="*.zip"

grep -Rni "\$[0-9]\|£[0-9]\|€[0-9]\|AED\|USD\|GBP" . --exclude-dir=.git --exclude-dir=node_modules --exclude="*.zip"

grep -Rni "checkout\|cart.js\|customer/account\|wallet\|accelerated_checkout\|myshopify" . --exclude-dir=.git --exclude-dir=node_modules --exclude="*.zip"

Verify:
python3 -m http.server 8090

Test:
http://localhost:8090/new-arrivals.html
http://localhost:8090/clothing.html
http://localhost:8090/hijabs.html
http://localhost:8090/mens.html

Final report:
- product count per page
- product pages created
- product links fixed
- assets/images used
- grep checks clean
- local test result
