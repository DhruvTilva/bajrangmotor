# Bajrang Motors: owner kit

These are the jobs that need the owner's own accounts. Copy and paste the texts.

## 1. Before going live (15 minutes)

1. Choose the domain. In `src/data/business.js`, set `SITE_URL = 'https://bajrangmotor.com'` (no `/` at the end).
2. Run `npm run build`, then deploy `dist/`.
3. Fix these facts if they are wrong:
   - **Map pin:** the "Directions" pin (`21.017625, 71.4359626`) is about 250 m from the map embed (`21.0171, 71.4331`). Stand at the gate, open Google Maps, copy your location, and put it in `mapPin` in `business.js`.
   - **WhatsApp:** is 98259 52459 on WhatsApp? If it isn't, change `whatsapp` in `business.js`, or set it to `''` to hide the WhatsApp buttons.
   - **FAQ timing:** the FAQ says alignment takes about 30–45 minutes and balancing about 30 minutes. Change `src/data/faq.js` if that's wrong.

## 2. Google Search Console and Bing (free)

1. Go to search.google.com/search-console, choose **Add property**, then **Domain**, and add the DNS TXT record at your domain seller.
   - If you can't edit DNS, choose **URL prefix** instead. Copy the `content="..."` code into `verification.google` in `business.js`, rebuild, and deploy.
2. Under **Sitemaps**, submit `sitemap.xml`. Then use **URL inspection** on the home page and choose **Request indexing**.
3. Go to bing.com/webmasters and choose **Import from Google Search Console**. This takes one click.
4. Run `npm run indexnow` after each deploy that changes content.
5. Optional: create a GA4 property, put the `G-XXXX` id in `analytics.ga4`, rebuild, and deploy. Call, WhatsApp, directions and review clicks then appear as events.

## 3. Google Business Profile (the most important step for Maps)

Go to business.google.com and search "Bajrang Motors Rajula". A listing already exists (the site's map embed uses it). Choose **Claim** and verify it by phone or video.

- **Name:** `Bajrang Motors`. Don't add words like "Best car garage Rajula"; Google suspends profiles for that.
- **Primary category:** Auto repair shop.
- **Additional categories:** Wheel alignment service, Tire shop, Car repair and maintenance service, Auto tune up service.
- **Address:** Jafrabad Road, Bus Stand to Hindorana Chokadi, Near Gigev Marbal, Rajula, Gujarat 365560.
- **Phone:** +91 98259 52459 (primary). Add +91 99091 90316 as the additional phone.
- **Website:** `https://YOUR-DOMAIN/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- **Hours:** Mon–Sat 08:00–20:00. Sunday: set your real half-day hours.
- **Services:** 3D wheel alignment, wheel balancing, tyre fitting, puncture repair, car repair & service.
- **Description** (750 characters max):

> Bajrang Motors is a car workshop on Jafrabad Road in Rajula, between the bus stand and Hindorana Chokadi, near Gigev Marbal. For more than 25 years we have repaired and serviced cars for families and drivers from Rajula, Jafrabad, Hindorana, Dungar and nearby villages. We offer computerised 3D wheel alignment, wheel balancing, tyre fitting and puncture repair, and general car repair and servicing for Maruti Suzuki, Hyundai, Tata, Mahindra, Toyota, Honda, Kia and other cars. We explain the problem before we start work. Open Monday to Saturday, 8 am to 8 pm. Call or WhatsApp 98259 52459. We speak Gujarati, Hindi and English.

- **Photos:** add 10 or more real photos: the front with the board, the alignment machine, the balancing machine, a car on the ramp, the team, and the road with a landmark. Name the files before you upload them, e.g. `bajrang-motors-rajula-3d-wheel-alignment.jpg`. Add 2–3 new photos every month.
- **Posts:** add one per week (ideas in section 6).
- **Review link:** go to **Ask for reviews**, copy the link, paste it into `reviewUrl` in `business.js`, and rebuild. The site's "Review us" button then opens it. Print the link as a QR code for the counter. Any free QR generator works.

## 4. Reviews: ask every customer, the same way

Never offer discounts for reviews, never write reviews yourself, and don't ask only happy customers. All of these break Google's rules.

**WhatsApp (Gujarati):**
> નમસ્તે! બજરંગ મોટર્સ, રાજુલા પર આવવા બદલ આભાર. તમારો અનુભવ કેવો રહ્યો? Google પર તમારો સાચો રિવ્યૂ આપશો તો બીજા ગ્રાહકોને મદદ મળશે: [REVIEW LINK]

**WhatsApp (English):**
> Thank you for visiting Bajrang Motors, Rajula. How was your experience? An honest Google review helps other drivers find us: [REVIEW LINK]

**Reply to a good review:**
> Thank you, [name]! Glad your [car] is running well. See you at the next service. – Bajrang Motors, Rajula

**Reply to a bad review** (calm, within 24 hours, never argue):
> Sorry to hear this, [name]. This is not how we want anyone to leave. Please call us on 98259 52459 so we can look at the car again and put it right. – Bajrang Motors

## 5. Same name, address and phone everywhere

Google trusts a business more when every listing matches exactly. Copy the address from section 3 every time.

| Where | What to do |
|---|---|
| Justdial | The listing says "Opposite Balkrishna School, Hindorna". Change it to the address above (both landmarks can stay), and add the website. |
| Facebook page | Add the website, the address, the hours and the WhatsApp button. |
| Bing Places (bingplaces.com) | Import from Google Business Profile. |
| Apple Business Connect (businessconnect.apple.com) | Free; makes you show up in iPhone Maps. |
| Instagram business (optional) | Use the same name and bio, with the website link. |
| carchhe.com, IndiaMART (optional) | Free listings that already rank for "garage Rajula". |

Other businesses called "Bajrang Motors" exist in Pali, Ahmedabad and Pokaran. Always write **"Bajrang Motors, Rajula"** with this phone number, so Google doesn't mix them up.

## 6. 30-day content plan (Reels, Shorts, Facebook, Google posts)

Film vertically, 15–30 seconds. Show the result in the first 2 seconds. Add Gujarati text on screen and end with "બજરંગ મોટર્સ, રાજુલા · 98259 52459". Post each video to Instagram Reels, YouTube Shorts and Facebook, and post a photo to Google Business.

| Week | Ideas (one every 2–3 days) |
|---|---|
| 1 | Car pulling to one side, before and after alignment (show the screen numbers) · The 3D machine explained in 20 seconds · Meet the team |
| 2 | Puncture repair, start to finish · How to check tyre pressure at the petrol pump · "Steering vibrates at 80 km/h? That's balancing" |
| 3 | Uneven tyre wear: what it means · Checking a car before a long drive (link the website checklist) · Customer car handover (only with the customer's permission) |
| 4 | Myth: "alignment is only for new tyres" · A day at the workshop in 30 seconds · Monsoon/summer tyre tip |

Hashtags: #Rajula #RajulaGarage #Amreli #WheelAlignment #CarRepair #Gujarat. Use 3–5 per post, no more.

## 7. 30 / 60 / 90 days

- **By day 30:** domain live, Search Console and Bing verified, sitemap submitted, Business Profile claimed and complete, Justdial and Facebook fixed, review QR at the counter, 8 posts done.
- **By day 60:** 15+ new genuine reviews, all replied to; Apple and Bing listings done. Check Search Console → Performance to see which searches bring visitors.
- **By day 90:** add a new car-care guide in `src/content/guides.js` on a question customers really ask. Ask local partners (tyre dealers, petrol pumps, driving schools) to link to the website. Run PageSpeed Insights on the live site and fix anything red.
