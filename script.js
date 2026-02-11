// Core site configuration (edit values here or via the ?setup=1 config panel)
const SITE_CONFIG = {
  youName: "Bubu",
  herName: "Piu",
  loveNoteLines: [
    "For my Dudu — the one who makes every day sunny,",
    "who turns ordinary picnics into little miracles,",
    "and who makes this whole universe feel like it was rigged in our favour."
  ],
  songUrl: "", // e.g. direct MP3 or streaming link; see README for tips
  photos: [
    {
      id: "photo-1",
      src: "imges/photo_2026-02-11_17-52-31.jpg",
      srcset: "",
      alt: "A memory photo of us together",
      caption: "A tiny lucky moment, #1",
      message: "The picnic where the blanket heard all our secret giggles."
    },
    {
      id: "photo-2",
      src: "imges/photo_2026-02-11_17-52-35.jpg",
      srcset: "",
      alt: "Another memory photo of us",
      caption: "A tiny lucky moment, #2",
      message: "The way you laughed here made the whole world feel softer."
    },
    {
      id: "photo-3",
      src: "imges/photo_2026-02-11_17-52-36.jpg",
      srcset: "",
      alt: "A soft snapshot of us",
      caption: "A tiny lucky moment, #3",
      message: "Proof that even the camera ships Dudu and Bubu."
    },
    {
      id: "photo-4",
      src: "imges/photo_2026-02-11_17-52-38.jpg",
      srcset: "",
      alt: "A memory full of laughter",
      caption: "A tiny lucky moment, #4",
      message: "The ‘I can’t believe you’re real’ kind of smile."
    },
    {
      id: "photo-5",
      src: "imges/photo_2026-02-11_17-52-39.jpg",
      srcset: "",
      alt: "Another piece of our story",
      caption: "A tiny lucky moment, #5",
      message: "Somewhere between this click and now, you became home."
    },
    {
      id: "photo-6",
      src: "imges/photo_2026-02-11_17-52-40.jpg",
      srcset: "",
      alt: "A playful memory of us",
      caption: "A tiny lucky moment, #6",
      message: "Exhibit A that we’re a little chaotic and very in love."
    },
    {
      id: "photo-7",
      src: "imges/photo_2026-02-11_17-52-41.jpg",
      srcset: "",
      alt: "A sweet memory together",
      caption: "A tiny lucky moment, #7",
      message: "The kind of soft that makes time walk slower for us."
    },
    {
      id: "photo-8",
      src: "imges/photo_2026-02-11_17-52-42.jpg",
      srcset: "",
      alt: "Another soft snapshot of us",
      caption: "A tiny lucky moment, #8",
      message: "The universe saying: ‘Yes, these two. Together, please.’"
    },
    {
      id: "photo-9",
      src: "imges/photo_2026-02-11_17-52-43.jpg",
      srcset: "",
      alt: "A favourite memory photo",
      caption: "A tiny lucky moment, #9",
      message: "The photo I look at when I miss you a little extra."
    },
    {
      id: "photo-10",
      src: "imges/photo_2026-02-11_17-52-44.jpg",
      srcset: "",
      alt: "A little snapshot of us",
      caption: "A tiny lucky moment, #10",
      message: "Every pixel here is just my heart saying ‘stay’."
    },
    {
      id: "photo-11",
      src: "imges/photo_2026-02-11_17-52-45.jpg",
      srcset: "",
      alt: "One more memory of us together",
      caption: "A tiny lucky moment, #11",
      message: "If luck had a face, it would look a lot like this moment."
    }
  ],
  memories: [
    {
      date: "Jan 2025",
      text: "The picnic where you stole my fries and my whole heart."
    },
    {
      date: "Mar 2025",
      text: "The walk home where we were laughing so hard we had to stop."
    },
    {
      date: "May 2025",
      text: "The rainy day that turned into the coziest blanket fort movie marathon."
    },
    {
      date: "Jul 2025",
      text: "The sunset that looked suspiciously like it was painted just for you."
    }
  ],
  cursorLoveNotes: [
    "I still get butterflies when you smile like that 💕",
    "You. Me. This little universe we accidentally built together ✨",
    "If I could pause any moment, it would probably be this one with you 🥺",
    "Somewhere, a universe high-fived itself when we met 💖",
    "Reminder: you are my favourite kind of magic.",
    "This second? Already one of my favourite memories of us."
  ],
  requirePassword: true,
  password: "30/6/2005"
};

const isPointerFine = window.matchMedia("(pointer: fine)").matches;

document.addEventListener("DOMContentLoaded", () => {
  const cursorLayer = document.getElementById("cursor-layer");
  const cursorToggle = document.getElementById("cursor-toggle");
  const shareButton = document.getElementById("share-button");
  const startButton = document.getElementById("start-button");
  const toFinalButton = document.getElementById("to-final-button");
  const finalSection = document.getElementById("final-section");
  const finalMessageLines = document.getElementById("final-message-lines");
  const couponButton = document.getElementById("coupon-button");
  const replayConfettiButton = document.getElementById("replay-confetti");
  const audioToggle = document.getElementById("audio-toggle");
  const fxToggle = document.getElementById("fx-toggle");
  const audioVolume = document.getElementById("audio-volume");
  const audioEl = document.getElementById("bg-audio");
  const passwordModal = document.getElementById("password-modal");
  const passwordInput = document.getElementById("password-input");
  const passwordSubmit = document.getElementById("password-submit");
  const passwordError = document.querySelector(".password-error");
  const configSection = document.getElementById("config-section");
  const configForm = document.getElementById("config-form");
  const scratchCanvas = document.getElementById("scratch-canvas");
  const scratchRevealButton = document.getElementById("scratch-reveal-button");
  const galleryGrid = document.querySelector(".gallery-grid");
  const timelineTrack = document.querySelector(".timeline-track");

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  const confettiCanvas = document.getElementById("confetti-canvas");

  let sparklesEnabled = true;
  let fxEnabled = true;
  let audioCtx = null;
  let currentCursorMood = "intro"; // intro → gallery → final

  let lastMoveX = null;
  let lastMoveY = null;
  let lastMoveTime = 0;
  let noteCooldownUntil = 0;
  let galleryState = {
    currentIndex: 0
  };

  // Apply song URL from config
  if (SITE_CONFIG.songUrl) {
    audioEl.src = SITE_CONFIG.songUrl;
  }

  // Update landing text with nicknames
  const landingTitle = document.getElementById("landing-title");
  if (landingTitle) {
    landingTitle.textContent = `Hey ${SITE_CONFIG.herName} 💖`;
  }

  // PASSWORD GATE -----------------------------------------------------------
  function maybeShowPassword() {
    if (!SITE_CONFIG.requirePassword) return;
    passwordModal.classList.add("active");
    passwordModal.setAttribute("aria-hidden", "false");
    setTimeout(() => passwordInput.focus(), 100);
  }

  function checkPassword() {
    const value = passwordInput.value.trim();
    if (!value) return;
    if (value === SITE_CONFIG.password) {
      passwordModal.classList.remove("active");
      passwordModal.setAttribute("aria-hidden", "true");
      passwordError.textContent = "";
    } else {
      passwordError.textContent = "Hmm, that doesn’t seem right. Try the word we picked.";
    }
  }

  passwordSubmit?.addEventListener("click", checkPassword);
  passwordInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      checkPassword();
    }
  });

  // CURSOR SPARKLES / TAP RIPPLES -----------------------------------------
  function spawnSparkle(x, y, strong = false) {
    if (!sparklesEnabled || !isPointerFine) return;
    const el = document.createElement("div");
    el.className = strong ? "cursor-sparkle strong" : "cursor-sparkle";
    el.classList.add(`mode-${currentCursorMood}`);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    cursorLayer.appendChild(el);
    setTimeout(() => el.remove(), strong ? 900 : 650);
  }

  function spawnRipple(x, y) {
    if (isPointerFine) return;
    const el = document.createElement("div");
    el.className = "tap-ripple";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    cursorLayer.appendChild(el);
    setTimeout(() => el.remove(), 550);
  }

  // Mobile equivalents: tap & long-press magic -----------------------------
  let touchMagicTimer = null;
  let lastTouchPoint = null;

  function handleTouchStartForMagic(x, y) {
    lastTouchPoint = { x, y };
    if (touchMagicTimer) {
      clearTimeout(touchMagicTimer);
    }
    touchMagicTimer = setTimeout(() => {
      // Long-press → mini photo popup
      touchMagicTimer = null;
      if (lastTouchPoint) {
        spawnPhotoPopup(lastTouchPoint.x, lastTouchPoint.y);
      }
    }, 650);
  }

  function handleTouchEndForMagic() {
    if (touchMagicTimer && lastTouchPoint) {
      // Short tap → love-note bubble
      clearTimeout(touchMagicTimer);
      touchMagicTimer = null;
      spawnCursorNote(lastTouchPoint.x, lastTouchPoint.y);
    }
    lastTouchPoint = null;
  }

  // Make the cursor tell a tiny story --------------------------------------
  function trackCursorMovement(x, y) {
    const now = Date.now();
    if (lastMoveX == null || lastMoveY == null) {
      lastMoveX = x;
      lastMoveY = y;
      lastMoveTime = now;
      return;
    }
    const dt = now - lastMoveTime || 16;
    const dx = x - lastMoveX;
    const dy = y - lastMoveY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const speed = distance / dt;
    lastMoveX = x;
    lastMoveY = y;
    lastMoveTime = now;

    // Slow, gentle movement spawns occasional love-note bubbles
    if (speed < 0.15 && now > noteCooldownUntil) {
      spawnCursorNote(x, y);
      noteCooldownUntil = now + 900;
    }
  }

  function spawnCursorNote(x, y) {
    const notes = SITE_CONFIG.cursorLoveNotes || [];
    if (!notes.length) return;
    const text = notes[Math.floor(Math.random() * notes.length)];
    const el = document.createElement("div");
    el.className = "cursor-note";
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    cursorLayer.appendChild(el);
    playFxChime();
    setTimeout(() => el.remove(), 2600);
  }

  function spawnHeart(x, y) {
    const mems = SITE_CONFIG.memories || [];
    const text =
      mems.length > 0
        ? mems[Math.floor(Math.random() * mems.length)].text
        : "One more little memory we’re about to make.";
    const wrapper = document.createElement("div");
    wrapper.className = "cursor-heart";
    wrapper.style.left = `${x}px`;
    wrapper.style.top = `${y}px`;

    const heart = document.createElement("div");
    heart.className = "cursor-heart-symbol";
    heart.textContent = "❤";

    const label = document.createElement("div");
    label.className = "cursor-heart-text";
    label.textContent = text;

    wrapper.appendChild(heart);
    wrapper.appendChild(label);
    cursorLayer.appendChild(wrapper);
    playFxChime();
    setTimeout(() => wrapper.remove(), 2300);
  }

  function handleAmbientClick(e) {
    if (!isPointerFine) return;
    const target = e.target;
    if (!target) return;
    const tag = target.tagName;
    if (
      tag === "BUTTON" ||
      tag === "A" ||
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      target.closest(".lightbox") ||
      target.closest(".password-modal") ||
      target.closest(".section-config")
    ) {
      return;
    }
    spawnHeart(e.clientX, e.clientY);
  }

  document.addEventListener("click", handleAmbientClick);

  // Secret cursor-only hotspots (Easter eggs) -------------------------------
  const secretHotspots = [
    {
      sectionId: "landing",
      top: "58%",
      left: "24%",
      message: "This is where I realised even planning a picnic with you feels special.",
      photoIndex: 0
    },
    {
      sectionId: "memories-section",
      top: "22%",
      left: "72%",
      message: "Somewhere between all these photos, I quietly chose you again and again.",
      photoIndex: 4
    },
    {
      sectionId: "final-section",
      top: "40%",
      left: "50%",
      message: "If you found this, it’s official: the universe ships us too.",
      // no fixed photoIndex here so a different image can appear each time
      photoIndex: null
    }
  ];

  function initSecretZones() {
    secretHotspots.forEach((spot) => {
      const section = document.getElementById(spot.sectionId);
      if (!section) return;
      if (getComputedStyle(section).position === "static") {
        section.style.position = "relative";
      }
      const zone = document.createElement("div");
      zone.className = "secret-zone";
      zone.style.top = spot.top;
      zone.style.left = spot.left;
      zone.dataset.photoIndex =
        typeof spot.photoIndex === "number" ? String(spot.photoIndex) : "";

      zone.addEventListener("mouseenter", () => {
        const rect = zone.getBoundingClientRect();
        showSecretPopup(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          spot.message,
          spot.photoIndex
        );
      });

      section.appendChild(zone);
    });
  }

  let activeSecretPopup = null;

  function showSecretPopup(x, y, message, photoIndex) {
    if (activeSecretPopup) {
      activeSecretPopup.remove();
      activeSecretPopup = null;
    }
    const popup = document.createElement("div");
    popup.className = "secret-popup";
    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;

    const inner = document.createElement("div");
    inner.className = "secret-popup-inner";

    const badge = document.createElement("div");
    badge.className = "secret-popup-badge";
    badge.textContent = "Hidden note unlocked";

    const text = document.createElement("p");
    text.className = "secret-popup-text";
    text.textContent = message;

    inner.appendChild(badge);
    inner.appendChild(text);

    const photos = SITE_CONFIG.photos || [];
    let chosen = null;
    if (typeof photoIndex === "number" && photos[photoIndex]) {
      chosen = photos[photoIndex];
    } else if (photos.length) {
      chosen = photos[Math.floor(Math.random() * photos.length)];
    }

    if (chosen) {
      const imgWrap = document.createElement("figure");
      imgWrap.className = "secret-popup-photo";
      const img = document.createElement("img");
      img.src = chosen.src;
      img.alt = chosen.alt || "";
      img.loading = "lazy";
      const figcap = document.createElement("figcaption");
      figcap.textContent = chosen.caption || "";
      imgWrap.appendChild(img);
      imgWrap.appendChild(figcap);
      inner.appendChild(imgWrap);
    }

    popup.appendChild(inner);
    cursorLayer.appendChild(popup);
    activeSecretPopup = popup;
    playFxChime();

    setTimeout(() => {
      if (popup === activeSecretPopup) {
        popup.remove();
        activeSecretPopup = null;
      } else {
        popup.remove();
      }
    }, 3800);
  }

  function spawnPhotoPopup(x, y) {
    const photos = SITE_CONFIG.photos || [];
    if (!photos.length) return;
    const index = Math.floor(Math.random() * photos.length);
    const chosen = photos[index];
    showSecretPopup(x, y, chosen.message || chosen.caption || "", index);
  }

  if (isPointerFine) {
    window.addEventListener("mousemove", (e) => {
      spawnSparkle(e.clientX, e.clientY, false);
      trackCursorMovement(e.clientX, e.clientY);
    });
  } else {
    window.addEventListener(
      "touchstart",
      (e) => {
        const t = e.touches[0];
        spawnRipple(t.clientX, t.clientY);
        handleTouchStartForMagic(t.clientX, t.clientY);
      },
      { passive: true }
    );

    window.addEventListener(
      "touchend",
      () => {
        handleTouchEndForMagic();
      },
      { passive: true }
    );
  }

  cursorToggle?.addEventListener("click", () => {
    sparklesEnabled = !sparklesEnabled;
    cursorToggle.setAttribute("aria-pressed", String(sparklesEnabled));
    const label = cursorToggle.querySelector(".icon-button-label");
    if (label) {
      label.textContent = sparklesEnabled ? "Sparkles on" : "Sparkles off";
    }
  });

  // Tiny FX audio toggle & helper -------------------------------------------
  fxToggle?.addEventListener("click", () => {
    fxEnabled = !fxEnabled;
    fxToggle.setAttribute("aria-pressed", String(fxEnabled));
    fxToggle.innerHTML = fxEnabled
      ? '🔔 <span class="icon-button-label">FX on</span>'
      : '🔕 <span class="icon-button-label">FX off</span>';
  });

  function playFxChime() {
    if (!fxEnabled) return;
    try {
      if (!audioCtx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return;
        audioCtx = new Ctor();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch {
      // fail silently
    }
  }

  // SHARE BUTTON -----------------------------------------------------------
  shareButton?.addEventListener("click", async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        shareButton.textContent = "Copied 💌";
        setTimeout(() => {
          shareButton.innerHTML = "💌 <span class=\"icon-button-label\">Copy secret link</span>";
        }, 1400);
      } else {
        window.prompt("Copy this secret link:", url);
      }
    } catch {
      window.prompt("Copy this secret link:", url);
    }
  });

  // AUDIO CONTROLS ---------------------------------------------------------
  audioEl.volume = parseFloat(audioVolume.value || "0.7");

  async function safePlayAudio() {
    try {
      await audioEl.play();
      audioToggle.setAttribute("aria-pressed", "true");
      audioToggle.innerHTML =
        "🎵 <span class=\"icon-button-label\">Playing</span>";
    } catch {
      // Autoplay might be blocked; user can tap manually
    }
  }

  audioToggle?.addEventListener("click", async () => {
    if (!SITE_CONFIG.songUrl) {
      alert("Add your song link in the setup panel or the code first.");
      return;
    }
    if (audioEl.paused) {
      await safePlayAudio();
    } else {
      audioEl.pause();
      audioToggle.setAttribute("aria-pressed", "false");
      audioToggle.innerHTML =
        "🔈 <span class=\"icon-button-label\">Tap to play</span>";
    }
  });

  audioVolume?.addEventListener("input", () => {
    audioEl.volume = parseFloat(audioVolume.value || "0.7");
  });

  // SCRATCH CARD -----------------------------------------------------------
  function initScratchCard() {
    if (!scratchCanvas) return;
    const target = scratchCanvas.parentElement;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    scratchCanvas.width = rect.width * dpr;
    scratchCanvas.height = rect.height * dpr;
    scratchCanvas.style.width = rect.width + "px";
    scratchCanvas.style.height = rect.height + "px";

    const ctx = scratchCanvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#ffebf6");
    gradient.addColorStop(1, "#ffe0c7");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "rgba(63,48,52,0.83)";
    ctx.font = "500 16px 'Inter', system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Scratch with your mouse or finger ✨", rect.width / 2, rect.height / 2);

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;
    let cleared = false;

    function eraseAt(x, y) {
      ctx.globalCompositeOperation = "destination-out";
      const radius = 22;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.closePath();
      ctx.globalCompositeOperation = "source-over";
    }

    function handlePointerDown(e) {
      isDrawing = true;
      const pos = getPos(e);
      lastX = pos.x;
      lastY = pos.y;
      eraseAt(pos.x, pos.y);
    }

    function handlePointerMove(e) {
      if (!isDrawing) return;
      const pos = getPos(e);
      eraseAt(pos.x, pos.y);
    }

    function handlePointerUp() {
      if (!isDrawing) return;
      isDrawing = false;
      if (!cleared) {
        const thresholdCleared = checkCleared();
        if (thresholdCleared) {
          cleared = true;
          target.classList.add("scratch-complete");
          scratchCanvas.style.transition = "opacity 600ms ease-out";
          scratchCanvas.style.opacity = "0";
          setTimeout(() => {
            scratchCanvas.remove();
          }, 650);
        }
      }
    }

    function getPos(e) {
      if (e.touches && e.touches.length) {
        const t = e.touches[0];
        const bounds = scratchCanvas.getBoundingClientRect();
        return {
          x: t.clientX - bounds.left,
          y: t.clientY - bounds.top
        };
      } else {
        const bounds = scratchCanvas.getBoundingClientRect();
        return {
          x: e.clientX - bounds.left,
          y: e.clientY - bounds.top
        };
      }
    }

    function checkCleared() {
      try {
        const sample = ctx.getImageData(0, 0, scratchCanvas.width / dpr, scratchCanvas.height / dpr);
        let clearedPixels = 0;
        const total = sample.data.length / 4;
        for (let i = 3; i < sample.data.length; i += 4) {
          if (sample.data[i] === 0) clearedPixels++;
        }
        const ratio = clearedPixels / total;
        return ratio > 0.6;
      } catch {
        return false;
      }
    }

    scratchCanvas.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseup", handlePointerUp);

    scratchCanvas.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    window.addEventListener("touchend", handlePointerUp);
  }

  scratchRevealButton?.addEventListener("click", () => {
    if (scratchCanvas && scratchCanvas.parentElement) {
      scratchCanvas.parentElement.classList.add("scratch-complete");
      scratchCanvas.remove();
    }
  });

  // GALLERY + LIGHTBOX -----------------------------------------------------
  function buildGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = "";
    SITE_CONFIG.photos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "gallery-card";
      figure.tabIndex = 0;
      figure.dataset.index = index.toString();

      const img = document.createElement("img");
      img.src = photo.src;
      if (photo.srcset) {
        img.srcset = photo.srcset;
      }
      img.loading = "lazy";
      img.alt = photo.alt || "";

      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption || "";

      const pop = document.createElement("div");
      pop.className = "gallery-pop";
      const messageText =
        photo.message ||
        `A tiny piece of our story, saved as memory #${index + 1}.`;
      pop.innerHTML = `
        <div class="gallery-pop-inner">
          <span class="gallery-pop-label">Sweet little note</span>
          <p class="gallery-pop-text">${messageText}</p>
        </div>
      `;

      figure.appendChild(img);
      figure.appendChild(caption);
      figure.appendChild(pop);
      galleryGrid.appendChild(figure);
    });

    galleryGrid.addEventListener("click", (e) => {
      const figure = e.target.closest(".gallery-card");
      if (!figure) return;
      const index = parseInt(figure.dataset.index || "0", 10);
      openLightbox(index);
    });

    galleryGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const figure = e.target.closest(".gallery-card");
        if (!figure) return;
        e.preventDefault();
        const index = parseInt(figure.dataset.index || "0", 10);
        openLightbox(index);
      }
    });
  }

  function buildTimeline() {
    if (!timelineTrack) return;
    timelineTrack.innerHTML = "";
    SITE_CONFIG.memories.forEach((memory) => {
      const card = document.createElement("article");
      card.className = "timeline-card";

      const date = document.createElement("div");
      date.className = "timeline-date";
      date.textContent = memory.date;

      const text = document.createElement("p");
      text.className = "timeline-text";
      text.textContent = memory.text;

      card.appendChild(date);
      card.appendChild(text);
      timelineTrack.appendChild(card);
    });
  }

  function openLightbox(index) {
    galleryState.currentIndex = index;
    const photo = SITE_CONFIG.photos[index];
    if (!photo) return;
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt || "";
    lightboxCaption.textContent = photo.caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  function showNext(step) {
    const total = SITE_CONFIG.photos.length;
    galleryState.currentIndex = (galleryState.currentIndex + step + total) % total;
    openLightbox(galleryState.currentIndex);
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => showNext(-1));
  lightboxNext?.addEventListener("click", () => showNext(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext(1);
    if (e.key === "ArrowLeft") showNext(-1);
  });

  // FINAL MESSAGE + CONFETTI -----------------------------------------------
  let finalShown = false;

  function typeOutFinalMessage() {
    if (finalShown) return;
    finalShown = true;
    finalMessageLines.innerHTML = "";
    SITE_CONFIG.loveNoteLines.forEach((line, idx) => {
      const p = document.createElement("p");
      p.className = "final-line";
      p.style.animationDelay = `${idx * 0.7}s`;
      p.textContent = line;
      finalMessageLines.appendChild(p);
    });
  }

  // Very lightweight confetti engine
  const confettiCtx = confettiCanvas.getContext("2d");
  let confettiPieces = [];
  let confettiRunning = false;

  function spawnConfettiBurst(strength = "normal") {
    const count = strength === "high" ? 220 : 120;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * w,
        y: -10,
        size: 6 + Math.random() * 4,
        speedY: 3 + Math.random() * 3,
        speedX: -1.5 + Math.random() * 3,
        color:
          Math.random() > 0.5
            ? "#ffd6f0"
            : Math.random() > 0.5
            ? "#ffe0c2"
            : "#f7d9a6",
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.2 + Math.random() * 0.4
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    const w = (confettiCanvas.width = window.innerWidth * (window.devicePixelRatio || 1));
    const h = (confettiCanvas.height = window.innerHeight * (window.devicePixelRatio || 1));
    const dpr = window.devicePixelRatio || 1;
    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    confettiCtx.clearRect(0, 0, w, h);

    confettiPieces.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotationSpeed;
    });
    confettiPieces = confettiPieces.filter((p) => p.y < window.innerHeight + 40);

    confettiPieces.forEach((p) => {
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rotation);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      confettiCtx.restore();
    });

    if (confettiPieces.length > 0) {
      requestAnimationFrame(stepConfetti);
    } else {
      confettiRunning = false;
    }
  }

  function revealFinalSection() {
    finalSection.hidden = false;
    finalSection.scrollIntoView({ behavior: "smooth", block: "center" });
    typeOutFinalMessage();
    const strength = !audioEl.paused && audioEl.currentTime > 0 ? "high" : "normal";
    spawnConfettiBurst(strength);

    if (!audioEl.paused) {
      const burstInterval = setInterval(() => {
        if (audioEl.paused || audioEl.ended) {
          clearInterval(burstInterval);
        } else {
          spawnConfettiBurst("normal");
        }
      }, 4000);
    }
  }

  toFinalButton?.addEventListener("click", revealFinalSection);
  replayConfettiButton?.addEventListener("click", () => {
    const strength = !audioEl.paused && audioEl.currentTime > 0 ? "high" : "normal";
    spawnConfettiBurst(strength);
  });

  // Cursor mood changes with sections ---------------------------------------
  function initCursorMoodObserver() {
    const mapping = [
      { id: "landing", mood: "intro" },
      { id: "memories-section", mood: "gallery" },
      { id: "final-section", mood: "final" }
    ];
    const sections = mapping
      .map((m) => {
        const el = document.getElementById(m.id);
        return el ? { ...m, el } : null;
      })
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const found = sections.find((s) => s.el === entry.target);
            if (found) {
              currentCursorMood = found.mood;
            }
          }
        });
      },
      { threshold: 0.4, rootMargin: "0px 0px -45% 0px" }
    );

    sections.forEach((s) => observer.observe(s.el));
  }

  // PDF COUPON --------------------------------------------------------------
  couponButton?.addEventListener("click", () => {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      alert("PDF engine not loaded yet. Try again in a second.");
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const title = `A date coupon for ${SITE_CONFIG.herName}`;
    const subtitle = `Redeemable for one cozy ${SITE_CONFIG.youName}-${SITE_CONFIG.herName} date`;
    doc.setFillColor(255, 246, 238);
    doc.rect(0, 0, 210, 297, "F");

    doc.setDrawColor(212, 169, 107);
    doc.setLineWidth(1.2);
    doc.roundedRect(15, 20, 180, 110, 8, 8);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(63, 48, 52);
    doc.setFontSize(22);
    doc.text(title, 105, 40, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(13);
    doc.text(subtitle, 105, 52, { align: "center" });

    doc.setFontSize(12);
    const body = [
      "This coupon can be traded at any time for:",
      "• one picnic / dinner date planned by Bubu,",
      "• unlimited hand-holding,",
      "• and at least three “you’re my favourite human” reminders."
    ];
    doc.text(body, 30, 70);

    doc.setFontSize(11);
    doc.text(
      "Valid forever. Not transferable. Redeemable by original Dudu only.",
      105,
      115,
      { align: "center" }
    );

    const fileName = `date-coupon-${SITE_CONFIG.youName}-${SITE_CONFIG.herName}.pdf`;
    doc.save(fileName.replace(/\s+/g, "-").toLowerCase());
  });

  // START BUTTON ------------------------------------------------------------
  startButton?.addEventListener("click", () => {
    document
      .getElementById("scratch-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (SITE_CONFIG.songUrl) {
      safePlayAudio();
    }
  });

  // CONFIG PANEL (?setup=1) -----------------------------------------------
  function maybeShowConfigPanel() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("setup") === "1") {
      configSection.hidden = false;
      fillConfigForm();
    }
  }

  function fillConfigForm() {
    if (!configForm) return;
    configForm.elements.youName.value = SITE_CONFIG.youName;
    configForm.elements.herName.value = SITE_CONFIG.herName;
    configForm.elements.loveNote.value = SITE_CONFIG.loveNoteLines.join("\n");
    configForm.elements.songUrl.value = SITE_CONFIG.songUrl || "";
    configForm.elements.photosJson.value = JSON.stringify(SITE_CONFIG.photos, null, 2);
    configForm.elements.memoriesJson.value = JSON.stringify(SITE_CONFIG.memories, null, 2);
    configForm.elements.requirePassword.checked = SITE_CONFIG.requirePassword;
    configForm.elements.password.value = SITE_CONFIG.password || "";
  }

  document
    .getElementById("config-apply")
    ?.addEventListener("click", () => {
      if (!configForm) return;
      const form = configForm.elements;
      try {
        SITE_CONFIG.youName = form.youName.value || SITE_CONFIG.youName;
        SITE_CONFIG.herName = form.herName.value || SITE_CONFIG.herName;
        SITE_CONFIG.loveNoteLines =
          form.loveNote.value.split("\n").map((l) => l.trim()).filter(Boolean) ||
          SITE_CONFIG.loveNoteLines;
        SITE_CONFIG.songUrl = form.songUrl.value || "";
        if (form.photosJson.value.trim()) {
          SITE_CONFIG.photos = JSON.parse(form.photosJson.value);
        }
        if (form.memoriesJson.value.trim()) {
          SITE_CONFIG.memories = JSON.parse(form.memoriesJson.value);
        }
        SITE_CONFIG.requirePassword = form.requirePassword.checked;
        SITE_CONFIG.password = form.password.value || SITE_CONFIG.password;
      } catch (err) {
        alert(
          "Something in your JSON looked off. Double-check the photos/memories JSON blocks."
        );
        console.error(err);
      }
      // Rebuild dynamic parts
      buildGallery();
      buildTimeline();
      typeOutFinalMessage();
      maybeShowPassword();
      fillConfigForm();
      alert("Config applied for this preview. Remember to also update script.js for a permanent change.");
    });

  // INIT -------------------------------------------------------------------
  buildGallery();
  buildTimeline();
  initScratchCard();
  initSecretZones();
  initCursorMoodObserver();
  maybeShowConfigPanel();
  maybeShowPassword();
});

