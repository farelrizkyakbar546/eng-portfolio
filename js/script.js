/* ==========================================================
   Farel Akbar Portfolio - Main JavaScript
   Covers: DOM, Date/String, Arrays, Loops, Functions,
   Conditionals (if-else & switch), Operators, Form Validation
   ========================================================== */

try {
    if (localStorage.getItem("portfolio-theme") === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
} catch (err) {
    // Ignore storage access errors in restricted environments
}

function parseLRC(lrcText) {
    const rawLines = lrcText.split(/\r?\n/);
    const parsed = [];

    for (let i = 0; i < rawLines.length; i++) {
        const line = rawLines[i].trim();
        if (!line) continue;

        const match = line.match(/^\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)$/);
        if (!match) continue;

        const minutes = parseInt(match[1], 10);
        const seconds = parseInt(match[2], 10);
        const fracStr = match[3] || "0";
        const frac = parseInt(fracStr, 10) / Math.pow(10, fracStr.length);
        const timeInSeconds = (minutes * 60) + seconds + frac;

        const cleanText = match[4].replace(/<\d{1,2}:\d{2}(?:\.\d{1,3})?>/g, "").trim();
        if (!cleanText) continue;

        parsed.push({
            time: timeInSeconds,
            text: cleanText
        });
    }

    parsed.sort(function (a, b) {
        return a.time - b.time;
    });

    return parsed;
}

function getGreeting(hour) {
    if (hour >= 5 && hour < 12) {
        return "Good Morning \u2014 Welcome to My Portfolio";
    } else if (hour >= 12 && hour < 18) {
        return "Good Afternoon \u2014 Welcome to My Portfolio";
    } else {
        return "Good Evening \u2014 Welcome to My Portfolio";
    }
}

function showNotification(container, typeClass, parts) {
    if (!container) return;

    container.classList.remove("alert-success", "alert-error");
    container.classList.add(typeClass);
    container.textContent = "";

    for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (part.bold) {
            const strong = document.createElement("strong");
            strong.textContent = part.text;
            container.appendChild(strong);
        } else {
            container.appendChild(document.createTextNode(part.text));
        }
    }

    container.style.display = "block";
}

function filterWorks(selectedCategory) {
    const cards = Array.from(document.querySelectorAll(".card[data-category]"));
    const statusEl = document.getElementById("filter-status");
    let visibleCount = 0;

    for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const cardCategory = card.dataset.category;

        if (selectedCategory === "all" || cardCategory === selectedCategory) {
            card.classList.remove("is-hidden");
            visibleCount++;
        } else {
            card.classList.add("is-hidden");
        }
    }

    if (statusEl) {
        statusEl.textContent = "Showing " + visibleCount + " of " + cards.length + " projects";
    }
}

function calculateEstimate(type, qty, urgency) {
    let basePrice = 0;
    let daysPerItem = 0;
    let serviceLabel = "";

    switch (type) {
        case "poster":
            basePrice = 150000;
            daysPerItem = 2;
            serviceLabel = "Poster / Event Design";
            break;
        case "promotional":
            basePrice = 200000;
            daysPerItem = 2;
            serviceLabel = "Promotional Brochure";
            break;
        case "web-ui":
            basePrice = 350000;
            daysPerItem = 3;
            serviceLabel = "Web UI & Layout Design";
            break;
        default:
            basePrice = 150000;
            daysPerItem = 2;
            serviceLabel = "Design Service";
    }

    let totalCost = basePrice * qty;
    let estimatedDays = daysPerItem * qty;

    if (urgency === "express") {
        totalCost = Math.round(totalCost * 1.3);
        estimatedDays = Math.max(1, Math.ceil(estimatedDays * 0.6));
    }

    return {
        serviceLabel,
        totalCost,
        estimatedDays
    };
}

function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();
    const notification = document.getElementById("form-notification");

    const roleInput = document.querySelector('input[name="category"]:checked');
    const role = roleInput ? roleInput.value : "Student";

    const preferenceCheckboxes = document.querySelectorAll('input[name="preference"]');
    const selectedPreferences = [];
    for (let i = 0; i < preferenceCheckboxes.length; i++) {
        if (preferenceCheckboxes[i].checked) {
            selectedPreferences.push(preferenceCheckboxes[i].value);
        }
    }

    if (name.length < 2) {
        const errorMsg = "Please enter your full name (at least 2 characters).";
        showNotification(notification, "alert-error", [
            { text: "Error: ", bold: true },
            { text: errorMsg, bold: false }
        ]);
        alert(errorMsg);
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        const errorMsg = "Please enter a valid email address.";
        showNotification(notification, "alert-error", [
            { text: "Error: ", bold: true },
            { text: errorMsg, bold: false }
        ]);
        alert(errorMsg);
        return false;
    }

    if (selectedPreferences.length === 0) {
        const errorMsg = "Please select at least one preferred reply channel.";
        showNotification(notification, "alert-error", [
            { text: "Error: ", bold: true },
            { text: errorMsg, bold: false }
        ]);
        alert(errorMsg);
        return false;
    }

    if (message.length < 10) {
        const errorMsg = "Please write a message of at least 10 characters.";
        showNotification(notification, "alert-error", [
            { text: "Error: ", bold: true },
            { text: errorMsg, bold: false }
        ]);
        alert(errorMsg);
        return false;
    }

    const replyVia = selectedPreferences.join(", ");
    const confirmed = confirm(
        "Hello " + name + " (" + role + "), send this message?\n\n" +
        "Topic: " + subject + "\n" +
        "Preferred Reply: " + replyVia
    );

    if (confirmed) {
        alert("Thank you, " + name + "! Your message has been sent successfully.");

        showNotification(notification, "alert-success", [
            { text: "Success! ", bold: true },
            { text: "Thank you ", bold: false },
            { text: name, bold: true },
            { text: " (" + role + "), your inquiry regarding \"" + subject + "\" has been received. Preferred reply via ", bold: false },
            { text: replyVia, bold: true },
            { text: " (" + email + ").", bold: false }
        ]);

        document.getElementById("contact-form").reset();
    } else {
        alert("Message sending cancelled.");
    }

    return true;
}

function resetForm() {
    const confirmReset = confirm("Are you sure you want to clear all form fields?");
    if (confirmReset) {
        document.getElementById("contact-form").reset();
        const notification = document.getElementById("form-notification");
        if (notification) {
            notification.style.display = "none";
            notification.textContent = "";
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const now = new Date();

    // 0. Light / Dark Theme Toggle (localStorage)
    const themeToggleBtn = document.getElementById("theme-toggle");
    function updateThemeButton() {
        if (!themeToggleBtn) return;
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const iconEl = themeToggleBtn.querySelector(".theme-icon");
        const labelEl = themeToggleBtn.querySelector(".theme-label");

        if (iconEl) {
            iconEl.textContent = isDark ? "\u2600" : "\u263E";
        }
        if (labelEl) {
            labelEl.textContent = isDark ? "Light" : "Dark";
        }
        themeToggleBtn.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    if (themeToggleBtn) {
        updateThemeButton();
        themeToggleBtn.addEventListener("click", function () {
            const isCurrentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
            const nextTheme = isCurrentlyDark ? "light" : "dark";

            if (nextTheme === "dark") {
                document.documentElement.setAttribute("data-theme", "dark");
            } else {
                document.documentElement.removeAttribute("data-theme");
            }

            try {
                localStorage.setItem("portfolio-theme", nextTheme);
            } catch (err) {
                // Ignore storage access errors
            }
            updateThemeButton();
        });
    }

    // 1. Dynamic copyright year
    const yearElement = document.getElementById("year-display");
    if (yearElement) {
        yearElement.textContent = now.getFullYear();
    }

    // 2. Time-based greeting banner (index.html)
    const greetingBanner = document.getElementById("greeting-banner");
    if (greetingBanner) {
        greetingBanner.textContent = getGreeting(now.getHours());
    }

    // 3. Mobile hamburger navigation
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        const links = navLinks.querySelectorAll("a");
        for (let i = 0; i < links.length; i++) {
            links[i].addEventListener("click", function () {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        }
    }

    // 4. Works category filter buttons (works.html)
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    if (filterButtons.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function () {
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                this.classList.add("active");
                filterWorks(this.dataset.filter);
            });
        }
    }

    // 5. Quick project estimator (contact.html)
    const estCalcBtn = document.getElementById("est-calc");
    const estOutput = document.getElementById("est-output");
    if (estCalcBtn && estOutput) {
        estCalcBtn.addEventListener("click", function () {
            const type = document.getElementById("est-type").value;
            const qty = parseInt(document.getElementById("est-qty").value, 10);
            const urgencyInput = document.querySelector('input[name="est-urgency"]:checked');
            const urgency = urgencyInput ? urgencyInput.value : "standard";

            estOutput.textContent = "";

            if (isNaN(qty) || qty < 1 || qty > 20) {
                const errStrong = document.createElement("strong");
                errStrong.textContent = "Invalid quantity: ";
                estOutput.appendChild(errStrong);
                estOutput.appendChild(document.createTextNode("Please enter a number between 1 and 20."));
                return;
            }

            const result = calculateEstimate(type, qty, urgency);
            const speedLabel = urgency === "express" ? "Express (+30%)" : "Standard";

            const titleEl = document.createElement("strong");
            titleEl.textContent = result.serviceLabel;
            estOutput.appendChild(titleEl);
            estOutput.appendChild(document.createTextNode(" (" + qty + " item, " + speedLabel + ")"));
            estOutput.appendChild(document.createElement("br"));

            estOutput.appendChild(document.createTextNode("Estimated Budget: "));
            const costEl = document.createElement("strong");
            costEl.textContent = "Rp " + result.totalCost.toLocaleString("id-ID");
            estOutput.appendChild(costEl);

            estOutput.appendChild(document.createTextNode(" \u00B7 Estimated Timeline: "));
            const daysEl = document.createElement("strong");
            daysEl.textContent = result.estimatedDays + " day(s)";
            estOutput.appendChild(daysEl);
        });
    }

    // 6. Synced Lyrics Audio Player, Equalizer & Smart Media Pause (about.html)
    const audioPlayer = document.getElementById("audio-player");
    const showcaseVideo = document.getElementById("showcase-video");
    const lyricsStage = document.getElementById("lyrics-stage");
    const lyricsBox = document.getElementById("lyrics-box");
    const lyricsSpotlight = document.getElementById("lyrics-spotlight");
    const eqBars = document.getElementById("eq-bars");
    const nowPlayingTitle = document.getElementById("now-playing-title");
    const trackIndicator = document.getElementById("track-indicator");
    const prevTrackBtn = document.getElementById("prev-track");
    const nextTrackBtn = document.getElementById("next-track");

    function setPlayingVisualState(isPlaying) {
        if (eqBars) {
            eqBars.classList.toggle("playing", isPlaying);
        }
        if (lyricsBox) {
            lyricsBox.classList.toggle("is-playing", isPlaying);
        }
    }

    if (showcaseVideo) {
        showcaseVideo.addEventListener("play", function () {
            if (audioPlayer && !audioPlayer.paused) {
                audioPlayer.pause();
            }
        });
    }

    if (audioPlayer && lyricsBox && typeof AUDIO_PLAYLIST !== "undefined" && AUDIO_PLAYLIST.length > 0) {
        let currentTrackIndex = 0;
        let parsedLyrics = [];
        let lyricElements = [];
        let activeLineIndex = -1;
        let activeDramaticIndex = -1;
        let spotlightWordEls = [];
        let syncFrameId = null;

        function clearSpotlight() {
            if (lyricsStage) {
                lyricsStage.classList.remove("spotlight-active");
            }
            if (lyricsSpotlight) {
                lyricsSpotlight.textContent = "";
            }
            activeDramaticIndex = -1;
            spotlightWordEls = [];
        }

        function syncDramaticSpotlight(track, currentTime) {
            if (!lyricsStage || !lyricsSpotlight || !track || !track.dramaticLines) {
                clearSpotlight();
                return false;
            }

            const lines = track.dramaticLines;
            let foundIdx = -1;

            for (let i = 0; i < lines.length; i++) {
                if (currentTime >= lines[i].start - 0.05 && currentTime < lines[i].end - 0.02) {
                    foundIdx = i;
                    break;
                }
            }

            if (foundIdx === -1) {
                clearSpotlight();
                return false;
            }

            const activeLine = lines[foundIdx];
            lyricsStage.classList.add("spotlight-active");

            if (foundIdx !== activeDramaticIndex) {
                lyricsSpotlight.textContent = "";
                spotlightWordEls = [];

                const lineEl = document.createElement("div");
                lineEl.className = "spotlight-line";

                for (let w = 0; w < activeLine.words.length; w++) {
                    const span = document.createElement("span");
                    span.className = "spotlight-word";
                    span.textContent = activeLine.words[w].text;
                    lineEl.appendChild(span);
                    spotlightWordEls.push(span);
                }

                lyricsSpotlight.appendChild(lineEl);
                activeDramaticIndex = foundIdx;
            }

            let currentWordIdx = -1;
            for (let w = 0; w < activeLine.words.length; w++) {
                if (activeLine.words[w].time <= currentTime + 0.04) {
                    currentWordIdx = w;
                } else {
                    break;
                }
            }

            for (let w = 0; w < spotlightWordEls.length; w++) {
                const wordEl = spotlightWordEls[w];
                if (w < currentWordIdx) {
                    wordEl.classList.add("revealed");
                    wordEl.classList.remove("current");
                } else if (w === currentWordIdx) {
                    wordEl.classList.add("revealed", "current");
                } else {
                    wordEl.classList.remove("revealed", "current");
                }
            }

            return true;
        }

        function stopSyncLoop() {
            if (syncFrameId !== null) {
                cancelAnimationFrame(syncFrameId);
                syncFrameId = null;
            }
        }

        function startSyncLoop() {
            stopSyncLoop();
            function tick() {
                syncLyrics();
                if (!audioPlayer.paused && !audioPlayer.ended) {
                    syncFrameId = requestAnimationFrame(tick);
                } else {
                    syncFrameId = null;
                }
            }
            syncFrameId = requestAnimationFrame(tick);
        }

        function loadTrack(index, shouldAutoPlay) {
            currentTrackIndex = (index + AUDIO_PLAYLIST.length) % AUDIO_PLAYLIST.length;
            const track = AUDIO_PLAYLIST[currentTrackIndex];

            if (nowPlayingTitle) {
                nowPlayingTitle.textContent = track.title + " \u2014 " + track.artist;
            }
            if (trackIndicator) {
                trackIndicator.textContent = "Track " + (currentTrackIndex + 1) + " / " + AUDIO_PLAYLIST.length;
            }

            stopSyncLoop();
            clearSpotlight();
            setPlayingVisualState(false);
            audioPlayer.src = encodeURI(track.src);
            audioPlayer.load();

            parsedLyrics = parseLRC(track.lrc);
            if (parsedLyrics.length > 0 && parsedLyrics[0].time > 2) {
                parsedLyrics.unshift({
                    time: 0,
                    text: "\u266A Instrumental Intro...",
                    isIntro: true
                });
            }

            lyricElements = [];
            activeLineIndex = -1;
            lyricsBox.textContent = "";
            lyricsBox.scrollTop = 0;

            for (let i = 0; i < parsedLyrics.length; i++) {
                (function (lineData) {
                    const p = document.createElement("p");
                    p.className = lineData.isIntro ? "lyric-line lyric-intro" : "lyric-line";
                    p.textContent = lineData.text;
                    p.addEventListener("click", function () {
                        audioPlayer.currentTime = lineData.time;
                        audioPlayer.play().catch(function () {});
                    });
                    lyricsBox.appendChild(p);
                    lyricElements.push(p);
                })(parsedLyrics[i]);
            }

            if (shouldAutoPlay) {
                audioPlayer.play().catch(function () {});
            }
        }

        function syncLyrics() {
            const currentTime = audioPlayer.currentTime;
            syncDramaticSpotlight(AUDIO_PLAYLIST[currentTrackIndex], currentTime);

            if (parsedLyrics.length === 0) return;

            let newIndex = -1;

            for (let i = 0; i < parsedLyrics.length; i++) {
                if (parsedLyrics[i].time <= currentTime + 0.15) {
                    newIndex = i;
                } else {
                    break;
                }
            }

            if (newIndex === activeLineIndex) return;
            activeLineIndex = newIndex;

            for (let i = 0; i < lyricElements.length; i++) {
                const el = lyricElements[i];
                el.classList.remove("active", "past");
                if (i < activeLineIndex) {
                    el.classList.add("past");
                } else if (i === activeLineIndex) {
                    el.classList.add("active");
                }
            }

            if (activeLineIndex >= 0 && lyricElements[activeLineIndex]) {
                const activeEl = lyricElements[activeLineIndex];
                const targetTop = Math.max(
                    0,
                    activeEl.offsetTop - (lyricsBox.clientHeight / 2) + (activeEl.clientHeight / 2)
                );
                lyricsBox.scrollTo({ top: targetTop, behavior: "smooth" });
            }
        }

        audioPlayer.addEventListener("play", function () {
            if (showcaseVideo && !showcaseVideo.paused) {
                showcaseVideo.pause();
            }
            setPlayingVisualState(true);
            startSyncLoop();
        });
        audioPlayer.addEventListener("pause", function () {
            stopSyncLoop();
            setPlayingVisualState(false);
        });
        audioPlayer.addEventListener("timeupdate", syncLyrics);
        audioPlayer.addEventListener("seeked", syncLyrics);
        audioPlayer.addEventListener("ended", function () {
            stopSyncLoop();
            clearSpotlight();
            setPlayingVisualState(false);
            loadTrack(currentTrackIndex + 1, true);
        });

        if (prevTrackBtn) {
            prevTrackBtn.addEventListener("click", function () {
                const wasPlaying = !audioPlayer.paused && !audioPlayer.ended;
                loadTrack(currentTrackIndex - 1, wasPlaying);
            });
        }

        if (nextTrackBtn) {
            nextTrackBtn.addEventListener("click", function () {
                const wasPlaying = !audioPlayer.paused && !audioPlayer.ended;
                loadTrack(currentTrackIndex + 1, wasPlaying);
            });
        }

        loadTrack(0, false);
    }

    // 7. Artwork Lightbox Gallery (works.html)
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxMeta = document.getElementById("lightbox-meta");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");
    const lightboxClose = document.getElementById("lightbox-close");
    const triggerImages = Array.from(document.querySelectorAll(".lightbox-trigger"));

    if (lightbox && lightboxImg && triggerImages.length > 0) {
        let visibleCards = [];
        let activeCardIndex = 0;

        function getVisibleCards() {
            const allCards = Array.from(document.querySelectorAll(".card[data-category]"));
            const shown = [];
            for (let i = 0; i < allCards.length; i++) {
                if (!allCards[i].classList.contains("is-hidden")) {
                    shown.push(allCards[i]);
                }
            }
            return shown;
        }

        function renderLightboxCard(index) {
            if (visibleCards.length === 0) return;

            if (index < 0) {
                activeCardIndex = visibleCards.length - 1;
            } else if (index >= visibleCards.length) {
                activeCardIndex = 0;
            } else {
                activeCardIndex = index;
            }

            const card = visibleCards[activeCardIndex];
            const imgEl = card.querySelector("img");
            const titleEl = card.querySelector("h3");
            const tagEl = card.querySelector(".card-tag");

            if (imgEl) {
                lightboxImg.src = imgEl.src;
                lightboxImg.alt = imgEl.alt;
            }
            if (lightboxTitle) {
                lightboxTitle.textContent = titleEl ? titleEl.textContent : "";
            }
            if (lightboxMeta) {
                const tagText = tagEl ? tagEl.textContent : "Artwork";
                lightboxMeta.textContent =
                    tagText + " \u00B7 " + (activeCardIndex + 1) + " of " + visibleCards.length;
            }

            lightbox.classList.add("open");
        }

        function closeLightbox() {
            lightbox.classList.remove("open");
        }

        for (let i = 0; i < triggerImages.length; i++) {
            triggerImages[i].addEventListener("click", function () {
                const parentCard = this.closest(".card[data-category]");
                visibleCards = getVisibleCards();
                const idx = visibleCards.indexOf(parentCard);
                renderLightboxCard(idx >= 0 ? idx : 0);
            });
        }

        if (lightboxPrev) {
            lightboxPrev.addEventListener("click", function () {
                renderLightboxCard(activeCardIndex - 1);
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener("click", function () {
                renderLightboxCard(activeCardIndex + 1);
            });
        }

        if (lightboxClose) {
            lightboxClose.addEventListener("click", closeLightbox);
        }

        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (!lightbox.classList.contains("open")) return;
            if (event.key === "Escape") closeLightbox();
            if (event.key === "ArrowLeft") renderLightboxCard(activeCardIndex - 1);
            if (event.key === "ArrowRight") renderLightboxCard(activeCardIndex + 1);
        });
    }
});
