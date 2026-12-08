(() => {
  // =========================================================
  // DRIFTING CAR ENTRY REVEAL ANIMATION
  // =========================================================
  const entryIntro = document.getElementById("entry-intro");
  const introSkipBtn = document.getElementById("intro-skip-btn");
  let introTimer = null;

  function finishIntro() {
    clearTimeout(introTimer);
    if (entryIntro) entryIntro.classList.add("is-done");
  }

  function playIntro() {
    if (!entryIntro) return;
    clearTimeout(introTimer);
    entryIntro.classList.remove("is-done", "is-playing");
    void entryIntro.offsetWidth;
    entryIntro.classList.add("is-playing");
    introTimer = setTimeout(finishIntro, 2100);
  }

  if (introSkipBtn) introSkipBtn.addEventListener("click", finishIntro);

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) finishIntro();
  else playIntro();

  const DISPATCH_PHONE = "917892883791";
  const VEHICLES = {
    sedan: { name: "Dzire / Etios (Sedan)", airport: 1150, local4: 1100, local8: 2100, perKm: 13, bata: 400 },
    suv: { name: "Ertiga / Innova (MUV)", airport: 1550, local4: 1500, local8: 2700, perKm: 18, bata: 400 },
    crysta: { name: "Innova Crysta (Premium)", airport: 1950, local4: 1900, local8: 3200, perKm: 22, bata: 400 },
    tempo: { name: "Tempo Traveller / Urbania", airport: 3400, local4: 3200, local8: 4800, perKm: 26, bata: 500 }
  };

  const HERO_SLIDES = {
    airport: {
      eyebrow: "24/7 KEMPEGOWDA AIRPORT TRANSFERS • JALAHALLI WEST",
      titleHtml: "Airport rides, <em>never late.</em>",
      desc: "Dedicated 3 AM–6 AM Kempegowda International Airport pickups from Jalahalli West, Yeshwanthpur, Peenya, and Hebbal—with flight tracking and zero surge.",
      chips: ["Sedan from ₹1,150", "Crysta ₹1,950", "Flight-Tracked Pickup"]
    },
    outstation: {
      eyebrow: "BENGALURU OUTSTATION • MYSORE • COORG • OOTY • TIRUPATI",
      titleHtml: "Highway trips, <em>all upfront.</em>",
      desc: "Clean AC Sedans, Innova Crystas, and 12-Seater Force Urbania vans with verified highway chauffeurs and crystal-clear ₹/km + bata billing.",
      chips: ["Sedan ₹13/km", "Ertiga ₹18/km", "Innova Crysta ₹22/km"]
    },
    local: {
      eyebrow: "LOCAL PACKAGES & PEENYA CORPORATE FLEET",
      titleHtml: "City & office travel, <em>on demand.</em>",
      desc: "Flexible 4hr/40km and 8hr/80km packages for Bengaluru meetings, hospital visits, and monthly corporate employee mobility with GST billing.",
      chips: ["4h/40km from ₹1,100", "8h/80km from ₹2,100", "GST Corporate Billing"]
    }
  };

  const SLIDE_ORDER = ["airport", "outstation", "local"];
  let currentSlideIdx = 0;
  let slideTimer = null;

  const DROP_PRESETS = {
    airport: [
      { label: "Kempegowda Airport (KIA) — ~35 km", value: "35", name: "Kempegowda Airport (KIA)" },
      { label: "KIA Terminal 2 (T2) — ~36 km", value: "36", name: "KIA Terminal 2" },
      { label: "Bengaluru City Pickup from KIA — ~35 km", value: "35", name: "Jalahalli / Bengaluru" },
      { label: "Custom Drop Address...", value: "custom", name: "Custom Bengaluru Drop" }
    ],
    local: [
      { label: "8 Hours / 80 km City Package", value: "8", name: "Local 8h / 80km" },
      { label: "4 Hours / 40 km Quick Errand", value: "4", name: "Local 4h / 40km" }
    ],
    outstation: [
      { label: "Mysore Round Trip (~300 km min)", value: "300", name: "Mysore (Round Trip)" },
      { label: "Coorg / Madikeri (~530 km)", value: "530", name: "Coorg (Round Trip)" },
      { label: "Ooty / Coonoor (~580 km)", value: "580", name: "Ooty (Round Trip)" },
      { label: "Tirupati Darshan (~520 km)", value: "520", name: "Tirupati (Round Trip)" },
      { label: "Chikmagalur (~500 km)", value: "500", name: "Chikmagalur (Round Trip)" },
      { label: "Custom Outstation City...", value: "custom", name: "Custom Outstation" }
    ]
  };

  const DEFAULT_LEADS = [
    {
      time: "Today, 11:20 AM",
      name: "Suresh Gowda",
      phone: "+91 98450 22190",
      trip: "Airport Transfer (Jalahalli West -> KIA T2)",
      vehicle: "Dzire / Etios (Sedan)",
      estimate: "₹1,150",
      source: "Website Calculator"
    },
    {
      time: "Today, 01:05 PM",
      name: "Meera Krishnan",
      phone: "+91 99001 44312",
      trip: "Outstation (Yeshwanthpur -> Mysore)",
      vehicle: "Innova Crysta (Premium)",
      estimate: "₹7,000",
      source: "AI WhatsApp Bot"
    }
  ];

  let activeTrip = "airport";
  let leads = loadLeads();

  function loadLeads() {
    try {
      const saved = JSON.parse(localStorage.getItem("monishka_demo_leads") || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {}
    return [...DEFAULT_LEADS];
  }

  function saveLead(lead) {
    leads.unshift(lead);
    try {
      localStorage.setItem("monishka_demo_leads", JSON.stringify(leads.slice(0, 15)));
    } catch (_) {}
  }

  // =========================================================
  // HERO FLIPPING CONTENT + DYNAMIC SERVICE BACKGROUND
  // =========================================================
  const heroFlipCard = document.getElementById("hero-flip-card");
  const heroEyebrow = document.getElementById("hero-eyebrow");
  const heroTitle = document.getElementById("hero-title");
  const heroDesc = document.getElementById("hero-desc");
  const heroHighlights = document.getElementById("hero-highlights");
  const heroPills = document.querySelectorAll(".hero-pill");
  const heroBgSlides = document.querySelectorAll(".hero-bg-slide");

  function setHeroSlide(slideKey, syncCalc = false) {
    const data = HERO_SLIDES[slideKey];
    if (!data) return;
    currentSlideIdx = SLIDE_ORDER.indexOf(slideKey);

    heroPills.forEach((p) => {
      const active = p.dataset.slide === slideKey;
      p.classList.toggle("active", active);
      p.setAttribute("aria-selected", String(active));
    });

    heroBgSlides.forEach((bg) => {
      bg.classList.toggle("active", bg.dataset.bg === slideKey);
    });

    heroFlipCard.classList.add("is-flipping");
    setTimeout(() => {
      heroEyebrow.textContent = data.eyebrow;
      heroTitle.innerHTML = data.titleHtml;
      heroDesc.textContent = data.desc;
      heroHighlights.innerHTML = "";
      data.chips.forEach((txt) => {
        const span = document.createElement("span");
        span.className = "clay-chip-light";
        span.textContent = txt;
        heroHighlights.appendChild(span);
      });
      heroFlipCard.classList.remove("is-flipping");
    }, 210);

    if (syncCalc) setTrip(slideKey, false);
  }

  function startHeroAutoFlip() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      currentSlideIdx = (currentSlideIdx + 1) % SLIDE_ORDER.length;
      setHeroSlide(SLIDE_ORDER[currentSlideIdx], false);
    }, 5200);
  }

  heroPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setHeroSlide(pill.dataset.slide, true);
      startHeroAutoFlip();
    });
  });

  const heroSection = document.getElementById("hero-section");
  heroSection.addEventListener("mouseenter", () => clearInterval(slideTimer));
  heroSection.addEventListener("mouseleave", startHeroAutoFlip);
  startHeroAutoFlip();

  // =========================================================
  // PAGE REDIRECT & SECTION TRANSITION EFFECT
  // =========================================================
  const transitionCurtain = document.getElementById("page-transition");
  const transitionLabel = document.getElementById("transition-label");
  function triggerRedirectTransition(label, callback) {
    transitionLabel.textContent = label || "Routing...";
    transitionCurtain.classList.add("active");
    setTimeout(() => {
      callback();
      setTimeout(() => transitionCurtain.classList.remove("active"), 260);
    }, 320);
  }

  document.querySelectorAll(".nav-redirect").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href) return;
      e.preventDefault();
      const label = link.dataset.label || "Loading Section...";
      const isHash = href.startsWith("#");
      const targetBlank = link.getAttribute("target") === "_blank";

      triggerRedirectTransition(label, () => {
        if (isHash) {
          const targetEl = document.querySelector(href);
          if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
        } else if (targetBlank) {
          window.open(href, "_blank", "noopener");
        } else {
          window.location.href = href;
        }
      });
    });
  });

  // =========================================================
  // FARE CALCULATOR & BOOKING CRM
  // =========================================================
  const tripTabs = document.querySelectorAll(".trip-tab");
  const dropPreset = document.getElementById("drop-preset");
  const dropInput = document.getElementById("drop-input");
  const dropLabel = document.getElementById("drop-label");
  const vehicleSelect = document.getElementById("vehicle-select");
  const datetimeInput = document.getElementById("datetime-input");
  const fareLabel = document.getElementById("fare-summary-label");
  const fareAmount = document.getElementById("fare-amount");
  const fareTag = document.getElementById("fare-rate-tag");
  const fareNotes = document.getElementById("fare-notes");
  const bookingForm = document.getElementById("booking-form");
  const formFeedback = document.getElementById("form-feedback");
  const calcStep1 = document.getElementById("calc-step-1");
  const calcStep2 = document.getElementById("calc-step-2");
  const calcNextBtn = document.getElementById("calc-next-btn");
  const calcBackBtn = document.getElementById("calc-back-btn");
  const step2RouteText = document.getElementById("step2-route-text");
  const step2FareText = document.getElementById("step2-fare-text");

  const dt = new Date(Date.now() + 2 * 3600 * 1000);
  dt.setMinutes(0, 0, 0);
  datetimeInput.value = new Date(dt.getTime() - dt.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

  function syncCustomDropVisibility() {
    const isCustom = activeTrip !== "local" && dropPreset.value === "custom";
    dropInput.hidden = !isCustom;
    if (isCustom) dropInput.focus();
  }

  function populateDropPresets(trip) {
    dropPreset.innerHTML = "";
    DROP_PRESETS[trip].forEach((opt) => {
      const el = document.createElement("option");
      el.value = opt.value;
      el.textContent = opt.label;
      el.dataset.name = opt.name;
      dropPreset.appendChild(el);
    });
    dropLabel.textContent = trip === "local" ? "Package Duration" : "Drop / Destination";
    dropInput.hidden = true;
    dropInput.value = "";
    updateFare();
  }

  function computeEstimate() {
    const v = VEHICLES[vehicleSelect.value];
    const presetOpt = dropPreset.options[dropPreset.selectedIndex];
    const rawVal = dropPreset.value;
    const presetVal = rawVal === "custom" ? 300 : Number(rawVal || 0);
    const destName = (dropInput.value || "").trim() || (presetOpt ? presetOpt.dataset.name : "");

    if (activeTrip === "airport") {
      return {
        amount: v.airport,
        label: "Estimated Airport Transfer (KIA)",
        tag: `${v.name.split(" (")[0]} • Base Fare`,
        notes: "Covers up to 35 km • Tolls & airport parking at actuals • Zero surge",
        destName
      };
    }
    if (activeTrip === "local") {
      const is4h = presetVal === 4;
      return {
        amount: is4h ? v.local4 : v.local8,
        label: is4h ? "Local 4 Hrs / 40 Km Package" : "Local 8 Hrs / 80 Km Package",
        tag: `${v.name.split(" (")[0]} • City AC`,
        notes: "Includes fuel & driver • Extra km/hr billed at standard city tariff",
        destName
      };
    }
    const estKm = Math.max(300, presetVal || 300);
    const total = estKm * v.perKm + v.bata;
    return {
      amount: total,
      label: `Outstation Est. (${estKm} km + 1d Bata)`,
      tag: `₹${v.perKm}/km + ₹${v.bata} Bata`,
      notes: `Min 300 km/day (${v.name.split(" (")[0]}) • Tolls & permit at actuals`,
      destName
    };
  }

  function updateFare() {
    const est = computeEstimate();
    fareLabel.textContent = est.label;
    fareAmount.textContent = `₹${est.amount.toLocaleString("en-IN")}`;
    fareTag.textContent = est.tag;
    fareNotes.textContent = est.notes;
    if (calcNextBtn) calcNextBtn.textContent = `Book This Ride (₹${est.amount.toLocaleString("en-IN")}) →`;
  }

  function setTrip(trip, syncHero = true) {
    activeTrip = trip;
    tripTabs.forEach((btn) => {
      const match = btn.dataset.trip === trip;
      btn.classList.toggle("active", match);
      btn.setAttribute("aria-selected", String(match));
    });
    calcStep1.hidden = false;
    calcStep2.hidden = true;
    populateDropPresets(trip);
    if (syncHero) setHeroSlide(trip, false);
  }

  tripTabs.forEach((btn) => btn.addEventListener("click", () => setTrip(btn.dataset.trip, true)));
  dropPreset.addEventListener("change", () => {
    syncCustomDropVisibility();
    updateFare();
  });
  vehicleSelect.addEventListener("change", updateFare);

  calcNextBtn.addEventListener("click", () => {
    const est = computeEstimate();
    const vehicleShort = VEHICLES[vehicleSelect.value].name.split(" (")[0];
    step2RouteText.textContent = `${activeTrip.toUpperCase()} • ${vehicleShort} (${est.destName})`;
    step2FareText.textContent = `Est. ₹${est.amount.toLocaleString("en-IN")}`;
    calcStep1.hidden = true;
    calcStep2.hidden = false;
  });

  calcBackBtn.addEventListener("click", () => {
    calcStep2.hidden = true;
    calcStep1.hidden = false;
  });

  document.querySelectorAll(".select-trip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      triggerRedirectTransition("Loading Fare Calculator...", () => {
        setTrip(btn.dataset.trip, true);
        document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
      });
    });
  });

  document.querySelectorAll(".book-car-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      triggerRedirectTransition("Preparing Vehicle Quote...", () => {
        vehicleSelect.value = btn.dataset.car;
        updateFare();
        document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
      });
    });
  });

  function normalizeIndianPhone(raw) {
    const digits = raw.replace(/\D/g, "");
    if (digits.length === 10 && /^[6-9]/.test(digits)) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
    if (digits.length === 12 && digits.startsWith("91") && /^[6-9]/.test(digits.slice(2))) {
      const local = digits.slice(2);
      return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
    }
    return null;
  }

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formFeedback.classList.remove("error");

    const pickup = document.getElementById("pickup-input").value.trim();
    const name = document.getElementById("cust-name").value.trim();
    const phone = normalizeIndianPhone(document.getElementById("cust-phone").value.trim());
    const when = datetimeInput.value.replace("T", " ");

    if (!pickup || !name || !phone) {
      formFeedback.classList.add("error");
      formFeedback.textContent = "Please enter pickup area, your name, and a valid 10-digit Indian mobile number.";
      return;
    }

    const est = computeEstimate();
    const vehicleName = VEHICLES[vehicleSelect.value].name;

    saveLead({
      time: "Just now",
      name,
      phone,
      trip: `${activeTrip.toUpperCase()} (${pickup} -> ${est.destName})`,
      vehicle: vehicleName,
      estimate: `₹${est.amount.toLocaleString("en-IN")}`,
      source: "Website Calculator"
    });

    const waText = encodeURIComponent(
      `Hi Monishka Cab! New Booking Request:\nName: ${name}\nPhone: ${phone}\nTrip: ${activeTrip.toUpperCase()}\nPickup: ${pickup}\nDrop: ${est.destName}\nDate/Time: ${when}\nVehicle: ${vehicleName}\nEst. Fare: ₹${est.amount.toLocaleString("en-IN")}`
    );

    formFeedback.innerHTML = "";
    const msgSpan = document.createElement("span");
    msgSpan.textContent = "Lead saved to Dispatch CRM! ";
    const waLink = document.createElement("a");
    waLink.href = `https://wa.me/${DISPATCH_PHONE}?text=${waText}`;
    waLink.target = "_blank";
    waLink.rel = "noopener";
    waLink.textContent = "Send Pre-Filled WhatsApp Dispatch ↗";
    waLink.style.color = "#15803d";
    waLink.style.fontWeight = "800";
    formFeedback.append(msgSpan, waLink);
  });

  populateDropPresets("airport");

  // =========================================================
  // MOBILE DRAWER
  // =========================================================
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  menuBtn.addEventListener("click", () => {
    const isHidden = drawer.hidden;
    drawer.hidden = !isHidden;
    menuBtn.setAttribute("aria-expanded", String(isHidden));
  });
  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      drawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // =========================================================
  // AI CHATBOT CONCIERGE
  // =========================================================
  const aiChat = document.getElementById("ai-chat");
  const aiLauncher = document.getElementById("ai-launcher");
  const mobileAiBtn = document.getElementById("mobile-open-ai-btn");
  const aiClose = document.getElementById("ai-close");
  const aiMessages = document.getElementById("ai-messages");
  const aiForm = document.getElementById("ai-form");
  const aiInput = document.getElementById("ai-input");
  let lastAiQuote = null;

  function addChatBubble(role, text, waUrl) {
    const div = document.createElement("div");
    div.className = `msg ${role === "user" ? "msg-user" : "msg-bot"}`;
    div.textContent = text;
    if (waUrl) {
      const br = document.createElement("br");
      const a = document.createElement("a");
      a.className = "msg-wa-btn";
      a.href = waUrl;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Confirm on WhatsApp ↗";
      div.append(br, a);
    }
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function buildBotReply(raw) {
    const q = raw.toLowerCase();

    if (raw === "__MISSED_CALL__") {
      return {
        text: "Missed-Call Auto-Textback Preview (fires in <10s if +91 78928 83791 is busy):\n\n\"Sorry we missed your call at Monishka Cab Bengaluru! Reply with your Pickup, Drop & Time and we'll confirm cab availability & fare in 30 seconds.\""
      };
    }

    const phoneFound = normalizeIndianPhone(raw);
    if (phoneFound && lastAiQuote) {
      saveLead({
        time: "Just now",
        name: "AI Chat Lead",
        phone: phoneFound,
        trip: lastAiQuote.summary,
        vehicle: lastAiQuote.vehicle,
        estimate: lastAiQuote.price,
        source: "AI Concierge Bot"
      });
      const waText = encodeURIComponent(
        `Hi Monishka Cab! AI Quote Confirmation:\nPhone: ${phoneFound}\nTrip: ${lastAiQuote.summary}\nVehicle: ${lastAiQuote.vehicle}\nEst. Fare: ${lastAiQuote.price}`
      );
      return {
        text: `Locked! Saved ${phoneFound} to Dispatch CRM for ${lastAiQuote.summary} (${lastAiQuote.price}). Tap below to send directly on WhatsApp:`,
        waUrl: `https://wa.me/${DISPATCH_PHONE}?text=${waText}`
      };
    }

    let carKey = "sedan";
    if (q.includes("crysta")) carKey = "crysta";
    else if (q.includes("ertiga") || q.includes("innova") || q.includes("suv") || q.includes("muv")) carKey = "suv";
    else if (q.includes("tempo") || q.includes("urbania") || q.includes("12")) carKey = "tempo";
    const car = VEHICLES[carKey];

    if (q.includes("bata") || q.includes("toll") || q.includes("rule") || q.includes("minimum")) {
      return {
        text: "Outstation terms: Min 300 km/calendar day, driver bata ₹400/day (₹500 for Tempo/Urbania), plus tolls, parking & state permits at actuals. Want a quote for Mysore, Coorg, or Airport?"
      };
    }

    if (q.includes("corporate") || q.includes("peenya") || q.includes("monthly")) {
      lastAiQuote = { summary: "Peenya Corporate Monthly Cab", vehicle: car.name, price: "Custom GST Plan" };
      return {
        text: "We serve Peenya, Yeshwanthpur & Hebbal offices with GST invoicing and dedicated chauffeurs. Share your 10-digit mobile number here to save your corporate inquiry & get our rate card!"
      };
    }

    if (q.includes("airport") || q.includes("kia") || q.includes("flight")) {
      const price = `₹${car.airport.toLocaleString("en-IN")}`;
      lastAiQuote = { summary: "Bengaluru -> Kempegowda Airport (KIA)", vehicle: car.name, price };
      return {
        text: `24/7 KIA Airport Transfer in ${car.name} starts at ${price} (tolls/parking at actuals, zero surge). Type your 10-digit mobile number to lock this ride or tap WhatsApp below:`,
        waUrl: `https://wa.me/${DISPATCH_PHONE}?text=${encodeURIComponent(`Hi Monishka Cab, need Airport Transfer (${car.name}, est ${price}).`)}`
      };
    }

    if (q.includes("local") || q.includes("hour") || q.includes("4h") || q.includes("8h") || q.includes("80km") || q.includes("40km")) {
      const is4 = q.includes("4h") || q.includes("40");
      const val = is4 ? car.local4 : car.local8;
      const pkg = is4 ? "4h / 40km" : "8h / 80km";
      const price = `₹${val.toLocaleString("en-IN")}`;
      lastAiQuote = { summary: `Bengaluru Local (${pkg})`, vehicle: car.name, price };
      return {
        text: `Local ${pkg} package in ${car.name} is ${price} (AC included). Reply with your mobile number to save & book, or open WhatsApp:`,
        waUrl: `https://wa.me/${DISPATCH_PHONE}?text=${encodeURIComponent(`Hi Monishka Cab, need Local ${pkg} (${car.name}, ${price}).`)}`
      };
    }

    const routes = [
      { key: "mysore", label: "Bengaluru -> Mysore Round Trip", km: 300 },
      { key: "coorg", label: "Bengaluru -> Coorg Round Trip", km: 530 },
      { key: "ooty", label: "Bengaluru -> Ooty Round Trip", km: 580 },
      { key: "tirupati", label: "Bengaluru -> Tirupati Round Trip", km: 520 },
      { key: "chikmagalur", label: "Bengaluru -> Chikmagalur", km: 500 }
    ];
    const matched = routes.find((r) => q.includes(r.key));
    if (matched || q.includes("outstation")) {
      const route = matched || { label: "Bengaluru Outstation (300 km min)", km: 300 };
      const est = route.km * car.perKm + car.bata;
      const price = `₹${est.toLocaleString("en-IN")}`;
      lastAiQuote = { summary: route.label, vehicle: car.name, price };
      return {
        text: `${route.label} in ${car.name} (~${route.km} km at ₹${car.perKm}/km + ₹${car.bata} bata) is approx ${price} (tolls actual). Drop your 10-digit phone number to save this quote or send via WhatsApp:`,
        waUrl: `https://wa.me/${DISPATCH_PHONE}?text=${encodeURIComponent(`Hi Monishka Cab, quote for ${route.label} in ${car.name} (~${price}).`)}`
      };
    }

    return {
      text: "I can quote Kempegowda Airport transfers, Bengaluru Local (4h/8h), or Outstation trips (Mysore, Coorg, Ooty, Tirupati). Tap a chip below or type your route & car!"
    };
  }

  function openAiChat() {
    aiChat.hidden = false;
    if (!aiMessages.children.length) {
      addChatBubble(
        "bot",
        "Namaskara! I'm Monishka AI (Bengaluru 24/7 Concierge). Ask me for Airport, Local 8h/80km, or Mysore/Coorg cab fares—or test the Missed-Call WhatsApp Demo below!"
      );
    }
    aiInput.focus();
  }

  aiLauncher.addEventListener("click", openAiChat);
  mobileAiBtn.addEventListener("click", openAiChat);
  aiClose.addEventListener("click", () => { aiChat.hidden = true; });

  function handleUserChat(text) {
    const display = text === "__MISSED_CALL__" ? "Show Missed-Call Auto-Textback Demo" : text;
    addChatBubble("user", display);
    const reply = buildBotReply(text);
    setTimeout(() => addChatBubble("bot", reply.text, reply.waUrl), 220);
  }

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => handleUserChat(chip.dataset.msg));
  });

  aiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = aiInput.value.trim();
    if (!val) return;
    aiInput.value = "";
    handleUserChat(val);
  });

  // =========================================================
  // MODALS (CRM + QR REVIEW)
  // =========================================================
  const modal = document.getElementById("demo-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  document.getElementById("modal-close").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });

  function openQrReviewModal() {
    modalTitle.textContent = "1-Tap Google Review & In-Cab QR Funnel";
    modalBody.innerHTML = `
      <div class="qr-preview">
        <strong style="font-size:15px;">Loved Your Ride With Monishka Cab?</strong>
        <p style="font-size:12.5px; color:#51617a; margin-top:4px;">Scan with phone camera &rarr; Opens Google Maps 5&#9733; Review directly (zero OTP login gates).</p>
        <svg viewBox="0 0 100 100" width="120" height="120" aria-label="Sample In-Cab Review QR Code">
          <rect width="100" height="100" fill="#ffffff" stroke="#0c1e42" stroke-width="2"/>
          <rect x="8" y="8" width="24" height="24" fill="#0c1e42"/><rect x="13" y="13" width="14" height="14" fill="#ffffff"/><rect x="17" y="17" width="6" height="6" fill="#0c1e42"/>
          <rect x="68" y="8" width="24" height="24" fill="#0c1e42"/><rect x="73" y="13" width="14" height="14" fill="#ffffff"/><rect x="77" y="17" width="6" height="6" fill="#0c1e42"/>
          <rect x="8" y="68" width="24" height="24" fill="#0c1e42"/><rect x="13" y="73" width="14" height="14" fill="#ffffff"/><rect x="17" y="77" width="6" height="6" fill="#0c1e42"/>
          <path d="M40 12h8v8h-8zm12 0h8v8h-8zM40 24h16v8H40zm-2 16h24v8H38zm10 12h12v12H48zm-10 8h8v16h-8zm28-18h20v8H66zm6 16h16v8H72zm-4 14h20v16H68zm-24 6h14v12H44z" fill="#2563eb"/>
        </svg>
        <p style="font-size:12px;"><strong>Automated Post-Trip WhatsApp:</strong> Sent 30 mins after ride ends + back-seat sticker inside every Dzire, Ertiga &amp; Crysta.</p>
      </div>
    `;
    modal.hidden = false;
  }

  document.getElementById("write-google-review-btn").addEventListener("click", openQrReviewModal);
})();
