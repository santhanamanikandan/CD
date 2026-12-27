/* ==========================================================================
   G. Madhavan Catering — Interactive UI & Dual Review Engine
   Features: EN/தமிழ் toggle, meal menus, dish showcase, poster lightbox,
             separate Food & Service reviews (localStorage), WhatsApp booking.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.CATERING_DATA;
  const REVIEWS_KEY = "gm_catering_reviews_v1";
  const VOTED_KEY = "gm_catering_voted_v1";

  const I18N = {
    en: {
      brandName: "G. Madhavan",
      brandSub: "Catering · Dindigul",
      navMenus: "Menus",
      navServices: "Services",
      navGallery: "Gallery",
      navReviews: "Reviews",
      navBook: "Book Event",
      heroTitle: "Traditional cooking & catering for marriages and functions.",
      heroLead:
        "Authentic vegetarian and non-vegetarian feasts prepared fresh by Cooking Master G. Madhavan in Dindigul — from morning muhurtham tiffin to grand banana leaf lunches and reception dinners.",
      ctaExploreMenus: "Explore Menus",
      ctaReviews: "Food & Service Reviews",
      statFood: "Food Taste",
      statService: "Catering Service",
      statLocation: "Serving",
      statLocationVal: "Dindigul & Around",
      heroCaption: "Traditional Banana Leaf Feast · பாரம்பரிய வாழை இலை விருந்து",
      chefEyebrow: "Cooking Master · சமையல் மாஸ்டர்",
      chefBio:
        "Dedicated to traditional home-style taste, hygienic kitchen preparation, and courteous banana leaf dining service for your family's special occasions. Whether it is a wedding, engagement, reception, or housewarming, every meal is planned around your guest count and preferences.",
      btnWhatsapp: "WhatsApp",
      srv1Title: "Marriage & Muhurtham",
      srv1Desc:
        "Full wedding meal planning across reception dinner, morning breakfast tiffin, and grand afternoon banana leaf lunch.",
      srv2Title: "Veg & Non-Veg Feasts",
      srv2Desc:
        "Separate, careful preparation for traditional vegetarian virundhu as well as custom non-vegetarian function menus.",
      srv3Title: "Full Catering Service",
      srv3Desc:
        "Trained, polite serving staff managing banana leaf setup, hot refills, hall cleanliness, and smooth guest flow.",
      srv4Title: "Family Functions",
      srv4Desc:
        "Flexible cooking packages for engagements, housewarmings, naming ceremonies, birthdays, and home gatherings.",
      serviceBannerCaption:
        "Respectful, timely banana leaf dining service · அமைதியான, சுத்தமான கேட்டரிங் சர்வீஸ்",
      menusEyebrow: "Function Menus · உணவுப் பட்டியல்",
      menusTitle: "Explore our meal menus",
      menusNote:
        "Current items loaded from your catering posters. Full packages and custom dish lists can be updated anytime in data.js.",
      dishesTitle: "Signature food showcase",
      dishesSub: "Popular dishes served at weddings & receptions",
      galleryEyebrow: "Menu Posters · அச்சிடப்பட்ட மெனு",
      galleryTitle: "Our original menu cards",
      galleryNote:
        "Tap or click any menu poster to zoom in and view the full Tamil item list.",
      reviewsEyebrow: "Guest Feedback · வாடிக்கையாளர் கருத்துகள்",
      reviewsTitle: "Food & Service Reviews",
      reviewsNote:
        "Every guest rates Food Taste and Catering Service separately. New reviews save in your browser until you connect a backend.",
      foodScoreLabel: "Food Reviews",
      foodScoreCaption: "Taste, freshness & quality",
      serviceScoreLabel: "Service Reviews",
      serviceScoreCaption: "Timeliness, hygiene & serving team",
      formTitle: "Share your review",
      formHint: "Rate both our food and our catering service from 1 to 5 stars.",
      fieldFoodRating: "Food taste rating",
      fieldServiceRating: "Service & team rating",
      fieldName: "Your name",
      fieldEvent: "Function type",
      fieldTitle: "Short title",
      fieldFoodComment: "Food review",
      fieldServiceComment: "Service review",
      btnSubmitReview: "Post Food & Service Review",
      tabAllReviews: "All (Food & Service)",
      tabFoodOnly: "Food Only",
      tabServiceOnly: "Service Only",
      btnResetDemo: "Restore sample reviews",
      contactEyebrow: "Bookings & Enquiries · முன்பதிவு",
      contactTitle: "Plan your next wedding or family function",
      contactLead:
        "Call G. Madhavan directly or send your event details on WhatsApp to discuss menus, guest counts, Veg/Non-Veg options, and dates.",
      primaryPhoneLabel: "Primary Mobile",
      secondaryPhoneLabel: "Alternate Mobile",
      locationCardLabel: "Location",
      locationCardValue: "Dindigul, Tamil Nadu",
      bookingTitle: "Quick WhatsApp Enquiry",
      bookingHint: "Fill in your event details to open a ready-to-send WhatsApp message.",
      inqName: "Your name",
      inqDate: "Function date",
      inqEvent: "Event type",
      inqGuests: "Approx. guests",
      inqPref: "Food preference",
      inqNotes: "Notes / Meal times",
      btnSendWhatsapp: "Send Enquiry on WhatsApp",
    },
    ta: {
      brandName: "G. மாதவன்",
      brandSub: "கேட்டரிங் · திண்டுக்கல்",
      navMenus: "உணவு பட்டியல்",
      navServices: "சேவைகள்",
      navGallery: "போஸ்டர்கள்",
      navReviews: "கருத்துகள்",
      navBook: "முன்பதிவு",
      heroTitle: "திருமணம் மற்றும் இல்ல விசேஷங்களுக்கான பாரம்பரிய சமையல் & கேட்டரிங்.",
      heroLead:
        "திண்டுக்கல் சமையல் மாஸ்டர் G. மாதவன் தலைமையில் சைவம் மற்றும் அசைவ விசேஷ விருந்துகள் — காலை டிபன், மதிய வாழை இலை விருந்து மற்றும் இரவு வரவேற்பு உணவு வகைகள்.",
      ctaExploreMenus: "உணவு பட்டியல் பார்க்க",
      ctaReviews: "உணவு & சேவை கருத்துகள்",
      statFood: "உணவு சுவை",
      statService: "கேட்டரிங் சேவை",
      statLocation: "சேவை பகுதி",
      statLocationVal: "திண்டுக்கல் & சுற்றுவட்டாரம்",
      heroCaption: "பாரம்பரிய வாழை இலை விருந்து · Traditional Banana Leaf Feast",
      chefEyebrow: "சமையல் மாஸ்டர் · Cooking Master",
      chefBio:
        "பாரம்பரிய வீட்டுச் சுவை, சுத்தமான சமையல் மற்றும் அமைதியான வாழை இலை பரிமாறும் சேவையுடன் உங்கள் இல்ல விசேஷங்களை சிறப்பாக நடத்தித் தருகிறோம். திருமணம், நிச்சயதார்த்தம், வரவேற்பு, கிரகப்பிரவேசம் அனைத்திற்கும் விருந்தினர் எண்ணிக்கைக்கு ஏற்ப சமையல் செய்யப்படும்.",
      btnWhatsapp: "வாட்ஸ்அப்",
      srv1Title: "திருமணம் & முகூர்த்தம்",
      srv1Desc:
        "இரவு வரவேற்பு உணவு, காலை முகூர்த்த டிபன் மற்றும் மதிய வாழை இலை கல்யாண விருந்து அனைத்தும் ஒரே இடத்தில்.",
      srv2Title: "சைவம் & அசைவம் விருந்து",
      srv2Desc:
        "பாரம்பரிய சைவ விருந்து மற்றும் உங்கள் விருப்பத்திற்கேற்ப அசைவ விசேஷ சமையல்.",
      srv3Title: "முழு கேட்டரிங் சர்வீஸ்",
      srv3Desc:
        "சுத்தமான வாழை இலை போடுதல், சுடச்சுட பரிமாறுதல் மற்றும் பணிவான பணியாளர் சேவை.",
      srv4Title: "இல்ல விசேஷங்கள்",
      srv4Desc:
        "நிச்சயதார்த்தம், கிரகப்பிரவேசம், பிறந்தநாள் மற்றும் குடும்ப விழாக்களுக்கான சிறப்பான தொகுப்புகள்.",
      serviceBannerCaption:
        "அமைதியான, சுத்தமான கேட்டரிங் சர்வீஸ் · Respectful Banana Leaf Service",
      menusEyebrow: "உணவுப் பட்டியல் · Function Menus",
      menusTitle: "விசேஷ உணவு வகைகள்",
      menusNote:
        "காலை, மதியம் மற்றும் இரவு உணவு வகைகள். உங்கள் விசேஷத்திற்கும் விருந்தினர் எண்ணிக்கைக்கும் ஏற்ப சைவம் & அசைவம் மாற்றிக் கொள்ளலாம்.",
      dishesTitle: "சிறப்பு உணவு புகைப்படங்கள்",
      dishesSub: "திருமண மற்றும் வரவேற்பு விழாக்களில் பரிமாறப்படும் உணவுகள்",
      galleryEyebrow: "அச்சிடப்பட்ட மெனு · Menu Posters",
      galleryTitle: "எங்கள் மெனு போஸ்டர்கள்",
      galleryNote:
        "முழு தமிழ் உணவுப் பட்டியலைப் பெரிதாகப் பார்க்க எந்த போஸ்டரையும் கிளிக் செய்யவும்.",
      reviewsEyebrow: "வாடிக்கையாளர் கருத்துகள் · Reviews",
      reviewsTitle: "உணவு & சேவை கருத்துகள்",
      reviewsNote:
        "ஒவ்வொரு வாடிக்கையாளரும் உணவு சுவை மற்றும் கேட்டரிங் சேவைக்கு தனித்தனியாக மதிப்பீடு வழங்கலாம்.",
      foodScoreLabel: "உணவு கருத்துகள்",
      foodScoreCaption: "சுவை, தரம் மற்றும் புத்துணர்ச்சி",
      serviceScoreLabel: "சேவை கருத்துகள்",
      serviceScoreCaption: "நேரம், சுத்தம் மற்றும் பரிமாறும் குழு",
      formTitle: "உங்கள் கருத்தைப் பதிவிடவும்",
      formHint: "உணவு சுவை மற்றும் கேட்டரிங் சேவைக்கு 1 முதல் 5 நட்சத்திரங்கள் வரை மதிப்பீடு அளிக்கவும்.",
      fieldFoodRating: "உணவு சுவை மதிப்பீடு",
      fieldServiceRating: "சேவை மதிப்பீடு",
      fieldName: "உங்கள் பெயர்",
      fieldEvent: "விசேஷ வகை",
      fieldTitle: "சுருக்கமான தலைப்பு",
      fieldFoodComment: "உணவு பற்றிய கருத்து",
      fieldServiceComment: "சேவை பற்றிய கருத்து",
      btnSubmitReview: "உணவு & சேவை கருத்தைப் பதிவிடவும்",
      tabAllReviews: "அனைத்தும்",
      tabFoodOnly: "உணவு மட்டும்",
      tabServiceOnly: "சேவை மட்டும்",
      btnResetDemo: "மாதிரி கருத்துகளை மீட்டமை",
      contactEyebrow: "முன்பதிவு & தொடர்புக்கு · Bookings",
      contactTitle: "உங்கள் அடுத்த விசேஷத்தை முன்பதிவு செய்யுங்கள்",
      contactLead:
        "உணவுப் பட்டியல், தேதி மற்றும் விருந்தினர் எண்ணிக்கையைப் பேச G. மாதவன் அவர்களை நேரடியாக அழைக்கவும் அல்லது வாட்ஸ்அப்பில் செய்தி அனுப்பவும்.",
      primaryPhoneLabel: "முதன்மை எண்",
      secondaryPhoneLabel: "மாற்று எண்",
      locationCardLabel: "இடம்",
      locationCardValue: "திண்டுக்கல், தமிழ்நாடு",
      bookingTitle: "விரைவு வாட்ஸ்அப் விசாரணை",
      bookingHint: "உங்கள் விவரங்களை நிரப்பினால் வாட்ஸ்அப் செய்தி தயாராகத் திறக்கும்.",
      inqName: "உங்கள் பெயர்",
      inqDate: "விசேஷ தேதி",
      inqEvent: "விசேஷ வகை",
      inqGuests: "விருந்தினர் எண்ணிக்கை",
      inqPref: "உணவு வகை",
      inqNotes: "குறிப்புகள்",
      btnSendWhatsapp: "வாட்ஸ்அப்பில் அனுப்பு",
    },
  };

  const SCORE_LABELS = {
    1: "1 / 5",
    2: "2 / 5",
    3: "3 / 5",
    4: "4 / 5",
    5: "5 / 5",
  };

  // App State
  let currentLang = "en";
  let activeMenuKey = "morning";
  let reviews = loadReviews();
  let votedIds = loadVotedIds();
  let activeReviewView = "all";
  let activeSort = "newest";
  let selectedFoodRating = 0;
  let selectedServiceRating = 0;
  let toastTimer = null;

  // DOM References
  const langToggle = document.getElementById("lang-toggle");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const menuTabsEl = document.getElementById("menu-tabs");
  const menuPanelEl = document.getElementById("menu-panel");
  const dishesGridEl = document.getElementById("dishes-grid");
  const postersGridEl = document.getElementById("posters-grid");

  const heroFoodRating = document.getElementById("hero-food-rating");
  const heroServiceRating = document.getElementById("hero-service-rating");
  const avgFoodRatingEl = document.getElementById("avg-food-rating");
  const avgServiceRatingEl = document.getElementById("avg-service-rating");
  const avgFoodStarsEl = document.getElementById("avg-food-stars");
  const avgServiceStarsEl = document.getElementById("avg-service-stars");
  const foodReviewCountEl = document.getElementById("food-review-count");
  const serviceReviewCountEl = document.getElementById("service-review-count");
  const foodDistEl = document.getElementById("food-distribution");
  const serviceDistEl = document.getElementById("service-distribution");

  const reviewListEl = document.getElementById("review-list");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const sortSelect = document.getElementById("sort-reviews");
  const resetReviewsBtn = document.getElementById("reset-reviews-btn");

  const reviewForm = document.getElementById("write-review");
  const foodPicker = document.getElementById("food-star-picker");
  const servicePicker = document.getElementById("service-star-picker");
  const foodRatingText = document.getElementById("food-rating-text");
  const serviceRatingText = document.getElementById("service-rating-text");
  const reviewerNameInput = document.getElementById("reviewer-name");
  const eventTypeSelect = document.getElementById("event-type");
  const reviewTitleInput = document.getElementById("review-title");
  const foodCommentInput = document.getElementById("food-comment");
  const serviceCommentInput = document.getElementById("service-comment");

  const foodRatingError = document.getElementById("food-rating-error");
  const serviceRatingError = document.getElementById("service-rating-error");
  const nameError = document.getElementById("name-error");
  const foodCommentError = document.getElementById("food-comment-error");
  const serviceCommentError = document.getElementById("service-comment-error");

  const bookingForm = document.getElementById("booking-form");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const toastEl = document.getElementById("toast");
  const footerYear = document.getElementById("footer-year");

  // Storage helpers
  function loadReviews() {
    try {
      const raw = localStorage.getItem(REVIEWS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // Ignore storage errors
    }
    return DATA.defaultReviews.map((r) => ({ ...r }));
  }

  function saveReviews() {
    try {
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function loadVotedIds() {
    try {
      const raw = localStorage.getItem(VOTED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (_) {
      // Ignore storage errors
    }
    return new Set();
  }

  function saveVotedIds() {
    try {
      localStorage.setItem(VOTED_KEY, JSON.stringify(Array.from(votedIds)));
    } catch (_) {
      // Ignore storage errors
    }
  }

  // Utilities
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function formatDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "Recent";
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  function createStarSvg(filled, type) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("star-icon");
    if (filled) svg.classList.add(type === "service" ? "is-service" : "is-food");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M12 2.5l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.38l-5.84 3.08 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z"
    );
    svg.appendChild(path);
    return svg;
  }

  function createStarRow(score, type) {
    const wrap = document.createElement("div");
    wrap.className = "stars-display";
    wrap.setAttribute("role", "img");
    wrap.setAttribute("aria-label", `${type} rating ${score} out of 5`);
    for (let i = 1; i <= 5; i += 1) {
      wrap.appendChild(createStarSvg(i <= score, type));
    }
    return wrap;
  }

  // Lightbox Modal
  function openLightbox(src, caption, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || "Preview image";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // Language Toggle
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "ta" ? "ta" : "en";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    langToggle.querySelectorAll(".lang-opt").forEach((span) => {
      span.classList.toggle("is-active", span.dataset.lang === lang);
    });
    renderMenus();
    renderDishes();
    renderPosters();
    renderDualSummaries();
  }

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ta" : "en");
  });

  // Render Interactive Menus
  function renderMenus() {
    const keys = Object.keys(DATA.menus);
    menuTabsEl.replaceChildren();
    keys.forEach((key) => {
      const menu = DATA.menus[key];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "menu-tab";
      if (key === activeMenuKey) btn.classList.add("is-active");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(key === activeMenuKey));
      btn.textContent = currentLang === "ta" ? menu.labelTa : `${menu.labelEn} · ${menu.labelTa}`;
      btn.addEventListener("click", () => {
        activeMenuKey = key;
        renderMenus();
      });
      menuTabsEl.appendChild(btn);
    });

    const active = DATA.menus[activeMenuKey];
    menuPanelEl.replaceChildren();

    const listCol = document.createElement("div");
    const head = document.createElement("div");
    head.className = "menu-panel-head";

    const titleWrap = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = currentLang === "ta" ? active.labelTa : `${active.labelEn} (${active.labelTa})`;
    const sub = document.createElement("p");
    sub.className = "menu-panel-sub";
    sub.textContent = currentLang === "ta" ? active.subtitleTa : active.subtitleEn;
    titleWrap.append(h3, sub);

    const tag = document.createElement("span");
    tag.className = "diet-tag";
    if (active.tag === "Custom") tag.classList.add("is-custom");
    tag.textContent = active.tag === "Custom" ? "Veg / Non-Veg" : "Pure Veg";

    head.append(titleWrap, tag);

    const ul = document.createElement("ul");
    ul.className = "menu-items-list";
    active.items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "menu-item-row";

      const names = document.createElement("div");
      names.className = "menu-item-names";
      const en = document.createElement("span");
      en.className = "menu-item-en";
      en.textContent = currentLang === "ta" ? item.ta : item.en;
      const ta = document.createElement("span");
      ta.className = "menu-item-ta";
      ta.textContent = currentLang === "ta" ? item.en : item.ta;
      names.append(en, ta);

      const cat = document.createElement("span");
      cat.className = "menu-item-cat";
      cat.textContent = item.cat;

      li.append(names, cat);
      ul.appendChild(li);
    });

    listCol.append(head, ul);

    const mediaCol = document.createElement("figure");
    mediaCol.className = "menu-panel-media";
    const img = document.createElement("img");
    img.src = active.image;
    img.alt = active.labelEn;
    img.loading = "lazy";
    mediaCol.appendChild(img);

    menuPanelEl.append(listCol, mediaCol);
  }

  // Render Featured Dish Cards
  function renderDishes() {
    dishesGridEl.replaceChildren();
    DATA.featuredDishes.forEach((dish) => {
      const card = document.createElement("article");
      card.className = "dish-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View ${dish.titleEn}`);

      const img = document.createElement("img");
      img.src = dish.image;
      img.alt = dish.titleEn;
      img.loading = "lazy";

      const body = document.createElement("div");
      body.className = "dish-card-body";

      const cat = document.createElement("span");
      cat.className = "dish-cat";
      cat.textContent = dish.category;

      const h4 = document.createElement("h4");
      h4.textContent = currentLang === "ta" ? dish.titleTa : dish.titleEn;

      const ta = document.createElement("p");
      ta.className = "dish-ta";
      ta.textContent = currentLang === "ta" ? dish.titleEn : dish.titleTa;

      const desc = document.createElement("p");
      desc.className = "dish-desc";
      desc.textContent = currentLang === "ta" ? dish.descTa : dish.descEn;

      body.append(cat, h4, ta, desc);
      card.append(img, body);

      const open = () => openLightbox(dish.image, `${dish.titleEn} · ${dish.titleTa}`, dish.titleEn);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });

      dishesGridEl.appendChild(card);
    });
  }

  // Render Original Uploaded Posters
  function renderPosters() {
    postersGridEl.replaceChildren();
    DATA.posters.forEach((poster) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "poster-card";

      const img = document.createElement("img");
      img.src = poster.image;
      img.alt = poster.alt;
      img.loading = "lazy";

      const meta = document.createElement("div");
      meta.className = "poster-card-meta";

      const title = document.createElement("span");
      title.className = "poster-card-title";
      title.textContent = currentLang === "ta" ? poster.titleTa : poster.titleEn;

      const sub = document.createElement("span");
      sub.className = "poster-card-sub";
      sub.textContent = currentLang === "ta" ? poster.titleEn : poster.titleTa;

      meta.append(title, sub);
      btn.append(img, meta);
      btn.addEventListener("click", () =>
        openLightbox(poster.image, `${poster.titleEn} · ${poster.titleTa}`, poster.alt)
      );
      postersGridEl.appendChild(btn);
    });
  }

  // Dual Rating Summary (Food + Service)
  function renderMiniDist(container, key, fillClass) {
    container.replaceChildren();
    const count = reviews.length;
    for (let star = 5; star >= 1; star -= 1) {
      const bucket = reviews.filter((r) => r[key] === star).length;
      const pct = count ? (bucket / count) * 100 : 0;

      const row = document.createElement("div");
      row.className = "dist-row";
      const lbl = document.createElement("span");
      lbl.textContent = `${star} ★`;
      const track = document.createElement("div");
      track.className = "dist-track";
      const fill = document.createElement("div");
      fill.className = fillClass;
      fill.style.width = `${pct.toFixed(1)}%`;
      track.appendChild(fill);
      const num = document.createElement("span");
      num.className = "dist-num";
      num.textContent = String(bucket);

      row.append(lbl, track, num);
      container.appendChild(row);
    }
  }

  function renderDualSummaries() {
    const count = reviews.length;
    const foodAvg = count ? reviews.reduce((s, r) => s + r.foodRating, 0) / count : 0;
    const serviceAvg = count ? reviews.reduce((s, r) => s + r.serviceRating, 0) / count : 0;

    heroFoodRating.textContent = count ? foodAvg.toFixed(1) : "—";
    heroServiceRating.textContent = count ? serviceAvg.toFixed(1) : "—";
    avgFoodRatingEl.textContent = count ? foodAvg.toFixed(1) : "0.0";
    avgServiceRatingEl.textContent = count ? serviceAvg.toFixed(1) : "0.0";

    const label =
      currentLang === "ta"
        ? `${count} கருத்துகள்`
        : count === 1
        ? "1 review"
        : `${count} reviews`;
    foodReviewCountEl.textContent = label;
    serviceReviewCountEl.textContent = label;

    avgFoodStarsEl.replaceChildren();
    avgServiceStarsEl.replaceChildren();
    for (let i = 1; i <= 5; i += 1) {
      avgFoodStarsEl.appendChild(createStarSvg(i <= Math.round(foodAvg), "food"));
      avgServiceStarsEl.appendChild(createStarSvg(i <= Math.round(serviceAvg), "service"));
    }

    renderMiniDist(foodDistEl, "foodRating", "dist-fill-food");
    renderMiniDist(serviceDistEl, "serviceRating", "dist-fill-service");
  }

  // Render Review Cards
  function renderReviews() {
    const sorted = reviews.slice().sort((a, b) => {
      if (activeSort === "food-high") return b.foodRating - a.foodRating || new Date(b.createdAt) - new Date(a.createdAt);
      if (activeSort === "service-high") return b.serviceRating - a.serviceRating || new Date(b.createdAt) - new Date(a.createdAt);
      if (activeSort === "helpful") return (b.helpful || 0) - (a.helpful || 0);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    reviewListEl.replaceChildren();
    if (!sorted.length) {
      const p = document.createElement("p");
      p.textContent = "No reviews yet. Be the first to rate our food and catering service!";
      p.style.padding = "2rem 0";
      p.style.color = "var(--ink-muted)";
      reviewListEl.appendChild(p);
      return;
    }

    sorted.forEach((rev) => {
      const card = document.createElement("article");
      card.className = "review-card";

      const head = document.createElement("div");
      head.className = "review-head";

      const reviewer = document.createElement("div");
      reviewer.className = "reviewer";
      const avatar = document.createElement("span");
      avatar.className = "avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = getInitials(rev.name);
      const info = document.createElement("div");
      const nameEl = document.createElement("p");
      nameEl.className = "reviewer-name";
      nameEl.textContent = rev.name;
      const metaEl = document.createElement("p");
      metaEl.className = "reviewer-meta";
      metaEl.textContent = formatDate(rev.createdAt);
      info.append(nameEl, metaEl);
      reviewer.append(avatar, info);

      const chip = document.createElement("span");
      chip.className = "event-chip";
      chip.textContent = rev.eventType || "Function";

      head.append(reviewer, chip);
      card.appendChild(head);

      if (rev.title) {
        const titleEl = document.createElement("h3");
        titleEl.className = "review-title";
        titleEl.textContent = rev.title;
        card.appendChild(titleEl);
      }

      const blocks = document.createElement("div");
      blocks.className = "dual-review-blocks";
      if (activeReviewView !== "all") blocks.classList.add("is-single");

      if (activeReviewView === "all" || activeReviewView === "food") {
        const foodBox = document.createElement("div");
        foodBox.className = "review-split-box";
        const fHead = document.createElement("div");
        fHead.className = "review-split-head";
        const fTag = document.createElement("span");
        fTag.className = "split-tag split-tag-food";
        fTag.textContent = "Food Review";
        fHead.append(fTag, createStarRow(rev.foodRating, "food"));
        const fText = document.createElement("p");
        fText.textContent = rev.foodComment;
        foodBox.append(fHead, fText);
        blocks.appendChild(foodBox);
      }

      if (activeReviewView === "all" || activeReviewView === "service") {
        const srvBox = document.createElement("div");
        srvBox.className = "review-split-box";
        const sHead = document.createElement("div");
        sHead.className = "review-split-head";
        const sTag = document.createElement("span");
        sTag.className = "split-tag split-tag-service";
        sTag.textContent = "Service Review";
        sHead.append(sTag, createStarRow(rev.serviceRating, "service"));
        const sText = document.createElement("p");
        sText.textContent = rev.serviceComment;
        srvBox.append(sHead, sText);
        blocks.appendChild(srvBox);
      }

      card.appendChild(blocks);

      const actions = document.createElement("div");
      actions.className = "review-actions";
      const isVoted = votedIds.has(rev.id);
      const helpfulBtn = document.createElement("button");
      helpfulBtn.type = "button";
      helpfulBtn.className = "action-btn";
      if (isVoted) helpfulBtn.classList.add("is-voted");
      helpfulBtn.setAttribute("aria-pressed", String(isVoted));
      helpfulBtn.dataset.action = "helpful";
      helpfulBtn.dataset.id = rev.id;
      helpfulBtn.textContent = `Helpful (${rev.helpful || 0})`;
      actions.appendChild(helpfulBtn);

      if (!rev.isDemo) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "action-btn action-btn-delete";
        delBtn.dataset.action = "delete";
        delBtn.dataset.id = rev.id;
        delBtn.textContent = "Remove";
        actions.appendChild(delBtn);
      }

      card.appendChild(actions);
      reviewListEl.appendChild(card);
    });
  }

  function renderAllReviews() {
    renderDualSummaries();
    renderReviews();
  }

  // Dual Star Pickers
  function bindStarPicker(container, textEl, errorEl, getVal, setVal) {
    const buttons = Array.from(container.querySelectorAll(".star-btn"));

    function updateUI(preview) {
      const current = getVal();
      const shown = preview || current;
      buttons.forEach((btn) => {
        const v = Number(btn.dataset.value);
        btn.classList.toggle("is-active", v <= current);
        btn.classList.toggle("is-hover", preview > 0 && v <= preview);
        btn.setAttribute("aria-checked", String(v === current));
      });
      textEl.textContent = shown ? SCORE_LABELS[shown] : "Select";
    }

    buttons.forEach((btn) => {
      const v = Number(btn.dataset.value);
      btn.addEventListener("mouseenter", () => updateUI(v));
      btn.addEventListener("focus", () => updateUI(v));
      btn.addEventListener("click", () => {
        setVal(v);
        errorEl.hidden = true;
        updateUI(0);
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          const next = Math.min(5, v + 1);
          setVal(next);
          errorEl.hidden = true;
          buttons[next - 1].focus();
          updateUI(0);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          const prev = Math.max(1, v - 1);
          setVal(prev);
          errorEl.hidden = true;
          buttons[prev - 1].focus();
          updateUI(0);
        }
      });
    });

    container.addEventListener("mouseleave", () => updateUI(0));
    return () => updateUI(0);
  }

  const refreshFoodPicker = bindStarPicker(
    foodPicker,
    foodRatingText,
    foodRatingError,
    () => selectedFoodRating,
    (v) => { selectedFoodRating = v; }
  );

  const refreshServicePicker = bindStarPicker(
    servicePicker,
    serviceRatingText,
    serviceRatingError,
    () => selectedServiceRating,
    (v) => { selectedServiceRating = v; }
  );

  // Submit Dual Review
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    foodRatingError.hidden = true;
    serviceRatingError.hidden = true;
    nameError.hidden = true;
    foodCommentError.hidden = true;
    serviceCommentError.hidden = true;

    const name = reviewerNameInput.value.trim();
    const foodComment = foodCommentInput.value.trim();
    const serviceComment = serviceCommentInput.value.trim();
    let invalid = false;

    if (!selectedFoodRating) {
      foodRatingError.textContent = "Please rate the food taste.";
      foodRatingError.hidden = false;
      invalid = true;
    }
    if (!selectedServiceRating) {
      serviceRatingError.textContent = "Please rate the catering service.";
      serviceRatingError.hidden = false;
      invalid = true;
    }
    if (name.length < 2) {
      nameError.textContent = "Please enter your name.";
      nameError.hidden = false;
      invalid = true;
    }
    if (foodComment.length < 6) {
      foodCommentError.textContent = "Please add a short food review.";
      foodCommentError.hidden = false;
      invalid = true;
    }
    if (serviceComment.length < 6) {
      serviceCommentError.textContent = "Please add a short service review.";
      serviceCommentError.hidden = false;
      invalid = true;
    }

    if (invalid) return;

    reviews.unshift({
      id: `user-${Date.now()}`,
      name,
      eventType: eventTypeSelect.value,
      title: reviewTitleInput.value.trim(),
      foodRating: selectedFoodRating,
      serviceRating: selectedServiceRating,
      foodComment,
      serviceComment,
      createdAt: new Date().toISOString(),
      helpful: 0,
      isDemo: false,
    });

    saveReviews();
    reviewForm.reset();
    selectedFoodRating = 0;
    selectedServiceRating = 0;
    refreshFoodPicker();
    refreshServicePicker();
    activeReviewView = "all";
    filterButtons.forEach((b) => {
      const isAll = b.dataset.view === "all";
      b.classList.toggle("is-active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });
    renderAllReviews();
    showToast("Thank you! Your food & service review has been posted.");
  });

  // Delegated Actions on Review Cards
  reviewListEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    const idx = reviews.findIndex((r) => r.id === id);
    if (idx === -1) return;

    if (action === "helpful") {
      if (votedIds.has(id)) {
        votedIds.delete(id);
        reviews[idx].helpful = Math.max(0, (reviews[idx].helpful || 0) - 1);
      } else {
        votedIds.add(id);
        reviews[idx].helpful = (reviews[idx].helpful || 0) + 1;
      }
      saveVotedIds();
      saveReviews();
      renderReviews();
    } else if (action === "delete") {
      reviews.splice(idx, 1);
      votedIds.delete(id);
      saveVotedIds();
      saveReviews();
      renderAllReviews();
      showToast("Review removed.");
    }
  });

  // Review Filter Tabs & Sort
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeReviewView = btn.dataset.view;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderReviews();
    });
  });

  sortSelect.addEventListener("change", () => {
    activeSort = sortSelect.value;
    renderReviews();
  });

  resetReviewsBtn.addEventListener("click", () => {
    reviews = DATA.defaultReviews.map((r) => ({ ...r }));
    votedIds = new Set();
    saveReviews();
    saveVotedIds();
    renderAllReviews();
    showToast("Sample reviews restored.");
  });

  // Quick WhatsApp Booking Enquiry
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inq-name").value.trim();
    if (!name) return;
    const date = document.getElementById("inq-date").value || "To be decided";
    const ev = document.getElementById("inq-event").value;
    const guests = document.getElementById("inq-guests").value || "Not specified";
    const pref = document.getElementById("inq-pref").value;
    const notes = document.getElementById("inq-notes").value.trim();

    const lines = [
      "Hello G. Madhavan Catering,",
      `Name: ${name}`,
      `Event: ${ev}`,
      `Date: ${date}`,
      `Approx. Guests: ${guests}`,
      `Preference: ${pref}`,
    ];
    if (notes) lines.push(`Notes: ${notes}`);

    const url = `https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp enquiry...");
  });

  // Mobile Menu
  navToggle.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  primaryNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A" && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Boot
  footerYear.textContent = String(new Date().getFullYear());
  renderMenus();
  renderDishes();
  renderPosters();
  renderAllReviews();
})();
