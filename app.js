/* ==========================================================================
   CD Studio — Client-side Review & UI Logic
   Frontend-only state persisted via localStorage.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "cd_studio_reviews_v1";
  const VOTED_KEY = "cd_studio_voted_v1";

  const SCORE_LABELS = {
    1: "1 / 5 — Needs work",
    2: "2 / 5 — Fair",
    3: "3 / 5 — Good",
    4: "4 / 5 — Very good",
    5: "5 / 5 — Excellent",
  };

  const DEFAULT_REVIEWS = [
    {
      id: "demo-1",
      name: "Ananya Krishnan",
      rating: 5,
      title: "Calm layout and effortless to read",
      comment:
        "Really appreciate how clean this page feels. Nothing fights for attention, and posting a review takes just a few seconds.",
      createdAt: "2026-12-20T09:15:00.000Z",
      helpful: 7,
      isDemo: true,
    },
    {
      id: "demo-2",
      name: "Karthik Subramanian",
      rating: 5,
      title: "Easy to drop into GitHub Pages",
      comment:
        "No frameworks or bundler setup needed. Opened index.html directly in my browser, checked the styling, and it looked great on mobile too.",
      createdAt: "2026-12-16T14:40:00.000Z",
      helpful: 5,
      isDemo: true,
    },
    {
      id: "demo-3",
      name: "Meera Patel",
      rating: 4,
      title: "Simple and practical starter",
      comment:
        "The review filter and live rating breakdown are thoughtful touches. Swapping the copy and images for my own project was straightforward.",
      createdAt: "2026-12-11T18:05:00.000Z",
      helpful: 3,
      isDemo: true,
    },
    {
      id: "demo-4",
      name: "Rohan Desai",
      rating: 5,
      title: "Fast, accessible, and clean code",
      comment:
        "Keyboard navigation on the star picker works cleanly and the spacing stays balanced across screen sizes.",
      createdAt: "2026-12-04T07:30:00.000Z",
      helpful: 4,
      isDemo: true,
    },
  ];

  // State
  let reviews = loadReviews();
  let votedIds = loadVotedIds();
  let activeFilter = "all";
  let activeSort = "newest";
  let selectedRating = 0;
  let toastTimer = null;

  // DOM References
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const heroAvgRating = document.getElementById("hero-avg-rating");
  const heroReviewCount = document.getElementById("hero-review-count");
  const avgRatingEl = document.getElementById("avg-rating");
  const avgStarsEl = document.getElementById("avg-stars");
  const totalReviewsLabel = document.getElementById("total-reviews-label");
  const distributionEl = document.getElementById("rating-distribution");
  const reviewListEl = document.getElementById("review-list");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const sortSelect = document.getElementById("sort-reviews");
  const resetReviewsBtn = document.getElementById("reset-reviews-btn");
  const footerYear = document.getElementById("footer-year");
  const toastEl = document.getElementById("toast");

  // Form DOM References
  const reviewForm = document.getElementById("write-review");
  const starPicker = document.getElementById("star-picker");
  const starButtons = Array.from(document.querySelectorAll(".star-btn"));
  const ratingText = document.getElementById("rating-text");
  const nameInput = document.getElementById("reviewer-name");
  const titleInput = document.getElementById("review-title");
  const commentInput = document.getElementById("review-comment");
  const charCount = document.getElementById("char-count");
  const ratingError = document.getElementById("rating-error");
  const nameError = document.getElementById("name-error");
  const commentError = document.getElementById("comment-error");

  // Storage helpers
  function loadReviews() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // Ignore storage read errors (e.g. private browsing restrictions)
    }
    return DEFAULT_REVIEWS.map((item) => ({ ...item }));
  }

  function saveReviews() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch (_) {
      // Ignore storage write errors
    }
  }

  function loadVotedIds() {
    try {
      const saved = localStorage.getItem(VOTED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (_) {
      // Ignore storage read errors
    }
    return new Set();
  }

  function saveVotedIds() {
    try {
      localStorage.setItem(VOTED_KEY, JSON.stringify(Array.from(votedIds)));
    } catch (_) {
      // Ignore storage write errors
    }
  }

  // Utilities
  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function formatDate(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "Recently";
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function createStarSvg(filled) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("star-icon");
    if (filled) svg.classList.add("is-filled");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M12 2.5l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.38l-5.84 3.08 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z"
    );
    svg.appendChild(path);
    return svg;
  }

  function createStarGroup(rating) {
    const wrapper = document.createElement("div");
    wrapper.className = "stars-display";
    wrapper.setAttribute("role", "img");
    wrapper.setAttribute("aria-label", `${rating} out of 5 stars`);
    for (let i = 1; i <= 5; i += 1) {
      wrapper.appendChild(createStarSvg(i <= rating));
    }
    return wrapper;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // Rendering
  function renderSummary() {
    const count = reviews.length;
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    const avg = count > 0 ? total / count : 0;
    const formattedAvg = count > 0 ? avg.toFixed(1) : "0.0";

    heroAvgRating.textContent = count > 0 ? `${formattedAvg} / 5` : "—";
    heroReviewCount.textContent = String(count);
    avgRatingEl.textContent = formattedAvg;
    totalReviewsLabel.textContent =
      count === 1 ? "Based on 1 review" : `Based on ${count} reviews`;

    avgStarsEl.replaceChildren();
    const rounded = Math.round(avg);
    for (let i = 1; i <= 5; i += 1) {
      avgStarsEl.appendChild(createStarSvg(i <= rounded));
    }

    distributionEl.replaceChildren();
    for (let score = 5; score >= 1; score -= 1) {
      const bucketCount = reviews.filter((r) => r.rating === score).length;
      const pct = count > 0 ? (bucketCount / count) * 100 : 0;

      const row = document.createElement("div");
      row.className = "dist-row";

      const label = document.createElement("span");
      label.textContent = `${score} ★`;

      const track = document.createElement("div");
      track.className = "dist-track";
      const fill = document.createElement("div");
      fill.className = "dist-fill";
      fill.style.width = `${pct.toFixed(1)}%`;
      track.appendChild(fill);

      const num = document.createElement("span");
      num.className = "dist-count";
      num.textContent = String(bucketCount);

      row.append(label, track, num);
      distributionEl.appendChild(row);
    }
  }

  function getFilteredAndSortedReviews() {
    const filtered = reviews.filter((r) => {
      if (activeFilter === "5") return r.rating === 5;
      if (activeFilter === "4") return r.rating === 4;
      if (activeFilter === "low") return r.rating <= 3;
      return true;
    });

    return filtered.slice().sort((a, b) => {
      if (activeSort === "highest") return b.rating - a.rating || new Date(b.createdAt) - new Date(a.createdAt);
      if (activeSort === "lowest") return a.rating - b.rating || new Date(b.createdAt) - new Date(a.createdAt);
      if (activeSort === "helpful") return (b.helpful || 0) - (a.helpful || 0);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }

  function renderReviews() {
    const items = getFilteredAndSortedReviews();
    reviewListEl.replaceChildren();

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const msg = document.createElement("p");
      msg.textContent = "No reviews match this filter yet. Be the first to share your thoughts.";
      empty.appendChild(msg);
      reviewListEl.appendChild(empty);
      return;
    }

    items.forEach((review) => {
      const card = document.createElement("article");
      card.className = "review-card";
      card.dataset.reviewId = review.id;

      // Header row
      const head = document.createElement("div");
      head.className = "review-head";

      const reviewer = document.createElement("div");
      reviewer.className = "reviewer";

      const avatar = document.createElement("span");
      avatar.className = "avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = getInitials(review.name);

      const info = document.createElement("div");
      const nameEl = document.createElement("p");
      nameEl.className = "reviewer-name";
      nameEl.textContent = review.name;

      const metaEl = document.createElement("p");
      metaEl.className = "reviewer-meta";
      metaEl.textContent = formatDate(review.createdAt);

      info.append(nameEl, metaEl);
      reviewer.append(avatar, info);

      const stars = createStarGroup(review.rating);
      head.append(reviewer, stars);
      card.appendChild(head);

      // Title (optional)
      if (review.title) {
        const titleEl = document.createElement("h3");
        titleEl.className = "review-title";
        titleEl.textContent = review.title;
        card.appendChild(titleEl);
      }

      // Comment
      const bodyEl = document.createElement("p");
      bodyEl.className = "review-body";
      bodyEl.textContent = review.comment;
      card.appendChild(bodyEl);

      // Actions
      const actions = document.createElement("div");
      actions.className = "review-actions";

      const isVoted = votedIds.has(review.id);
      const helpfulBtn = document.createElement("button");
      helpfulBtn.type = "button";
      helpfulBtn.className = "action-btn";
      if (isVoted) helpfulBtn.classList.add("is-voted");
      helpfulBtn.setAttribute("aria-pressed", String(isVoted));
      helpfulBtn.dataset.action = "helpful";
      helpfulBtn.dataset.id = review.id;
      helpfulBtn.textContent = `Helpful (${review.helpful || 0})`;
      actions.appendChild(helpfulBtn);

      if (!review.isDemo) {
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "action-btn action-btn-delete";
        deleteBtn.dataset.action = "delete";
        deleteBtn.dataset.id = review.id;
        deleteBtn.textContent = "Remove";
        actions.appendChild(deleteBtn);
      }

      card.appendChild(actions);
      reviewListEl.appendChild(card);
    });
  }

  function renderAll() {
    renderSummary();
    renderReviews();
  }

  // Star Picker Interactions
  function updateStarPickerUI(previewValue) {
    const displayValue = previewValue || selectedRating;
    starButtons.forEach((btn) => {
      const val = Number(btn.dataset.value);
      btn.classList.toggle("is-active", val <= selectedRating);
      btn.classList.toggle("is-hover", previewValue > 0 && val <= previewValue);
      btn.setAttribute("aria-checked", String(val === selectedRating));
    });
    ratingText.textContent = displayValue ? SCORE_LABELS[displayValue] : "Select a score";
  }

  starButtons.forEach((btn) => {
    const val = Number(btn.dataset.value);

    btn.addEventListener("mouseenter", () => updateStarPickerUI(val));
    btn.addEventListener("focus", () => updateStarPickerUI(val));

    btn.addEventListener("click", () => {
      selectedRating = val;
      ratingError.hidden = true;
      updateStarPickerUI(0);
    });

    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowUp") {
        event.preventDefault();
        const next = Math.min(5, val + 1);
        selectedRating = next;
        ratingError.hidden = true;
        starButtons[next - 1].focus();
        updateStarPickerUI(0);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
        event.preventDefault();
        const prev = Math.max(1, val - 1);
        selectedRating = prev;
        ratingError.hidden = true;
        starButtons[prev - 1].focus();
        updateStarPickerUI(0);
      }
    });
  });

  starPicker.addEventListener("mouseleave", () => updateStarPickerUI(0));

  // Form Validation & Submission
  function clearErrors() {
    ratingError.hidden = true;
    nameError.hidden = true;
    commentError.hidden = true;
  }

  commentInput.addEventListener("input", () => {
    charCount.textContent = `${commentInput.value.length} / 500`;
    if (commentInput.value.trim().length >= 8) commentError.hidden = true;
  });

  nameInput.addEventListener("input", () => {
    if (nameInput.value.trim().length >= 2) nameError.hidden = true;
  });

  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    const name = nameInput.value.trim();
    const title = titleInput.value.trim();
    const comment = commentInput.value.trim();
    let hasError = false;

    if (selectedRating < 1 || selectedRating > 5) {
      ratingError.textContent = "Please choose a star rating.";
      ratingError.hidden = false;
      hasError = true;
    }

    if (name.length < 2) {
      nameError.textContent = "Please enter your name.";
      nameError.hidden = false;
      hasError = true;
    }

    if (comment.length < 8) {
      commentError.textContent = "Please write at least a short sentence (8+ characters).";
      commentError.hidden = false;
      hasError = true;
    }

    if (hasError) return;

    const newReview = {
      id: `user-${Date.now()}`,
      name,
      rating: selectedRating,
      title,
      comment,
      createdAt: new Date().toISOString(),
      helpful: 0,
      isDemo: false,
    };

    reviews.unshift(newReview);
    saveReviews();

    // Reset filter to All & sort newest so user sees their review immediately
    activeFilter = "all";
    activeSort = "newest";
    sortSelect.value = "newest";
    filterButtons.forEach((b) => {
      const isAll = b.dataset.filter === "all";
      b.classList.toggle("is-active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });

    reviewForm.reset();
    selectedRating = 0;
    charCount.textContent = "0 / 500";
    updateStarPickerUI(0);
    renderAll();
    showToast("Thanks! Your review has been added.");
  });

  // Delegated Review Actions (Helpful / Remove)
  reviewListEl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;
    const index = reviews.findIndex((r) => r.id === id);
    if (index === -1) return;

    if (action === "helpful") {
      if (votedIds.has(id)) {
        votedIds.delete(id);
        reviews[index].helpful = Math.max(0, (reviews[index].helpful || 0) - 1);
      } else {
        votedIds.add(id);
        reviews[index].helpful = (reviews[index].helpful || 0) + 1;
      }
      saveVotedIds();
      saveReviews();
      renderReviews();
    } else if (action === "delete") {
      reviews.splice(index, 1);
      votedIds.delete(id);
      saveVotedIds();
      saveReviews();
      renderAll();
      showToast("Review removed.");
    }
  });

  // Filter & Sort Events
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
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

  // Restore Demo Reviews
  resetReviewsBtn.addEventListener("click", () => {
    reviews = DEFAULT_REVIEWS.map((item) => ({ ...item }));
    votedIds = new Set();
    saveReviews();
    saveVotedIds();
    activeFilter = "all";
    activeSort = "newest";
    sortSelect.value = "newest";
    filterButtons.forEach((b) => {
      const isAll = b.dataset.filter === "all";
      b.classList.toggle("is-active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });
    renderAll();
    showToast("Sample reviews restored.");
  });

  // Mobile Menu Toggle
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.tagName === "A" && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Initial Setup
  footerYear.textContent = String(new Date().getFullYear());
  renderAll();
})();
