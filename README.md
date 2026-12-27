# G. Madhavan Catering — Marriage & Function Website

A frontend-only website base for **G. Madhavan Catering** (Dindigul, Tamil Nadu) showcasing traditional marriage & family function cooking, complete **menu lists**, **menu posters**, **food showcase**, separate **Food Reviews & Service Reviews**, and a **WhatsApp booking enquiry** form.

No backend or build step is required — it works by opening `index.html` or deploying directly to GitHub Pages.

## Project Structure

```text
.
├── index.html          # Bilingual-ready semantic layout (EN / தமிழ்)
├── styles.css          # Heritage maroon, banana-leaf green & ivory theme
├── data.js             # Editable base file: menus, photos, chef details & reviews
├── app.js              # Menu tabs, lightbox, dual reviews & WhatsApp enquiry
├── assets/
│   ├── chef-madhavan.jpg
│   ├── wedding-feast-hero.jpg
│   ├── breakfast-tiffin-spread.jpg
│   ├── catering-service-hall.jpg
│   ├── dish-mushroom-biryani.jpg
│   ├── dish-paneer-masala.jpg
│   ├── dish-podi-uthappam.jpg
│   ├── dish-veg-pulao.jpg
│   ├── dish-veg-biryani.jpg
│   ├── poster-menu-1.jpg
│   ├── poster-menu-2.jpg   # Rotated upright from original upload
│   └── poster-menu-3.jpg
└── README.md
```

## Updating Your Full Data

All menus, dishes, posters, contact numbers, and sample reviews are stored in **`data.js`**. When you have your full menu, prices, non-veg items, or real customer reviews, edit that single file.

## Features

- **EN / தமிழ் language toggle** in the top navigation bar
- **Meal menu tabs**: Morning Tiffin, Afternoon Leaf Feast, Evening Dinner, Veg & Non-Veg Custom
- **Signature food gallery & uploaded menu posters** with click-to-zoom lightbox
- **Separate Food Reviews & Service Reviews**:
  - Live average rating & 1–5 star distribution bars for both **Food** and **Service**
  - Filter tabs: `All (Food & Service)`, `Food Only`, `Service Only`
  - Sort by newest, highest food rating, highest service rating, or most helpful
  - Interactive dual-rating submission form saved in `localStorage`
- **Direct Call (`9750177379`, `8608231339`) & WhatsApp Enquiry** form

## Running Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
