/**
 * profile.js
 * Génère dynamiquement les sessions vidéo et leur contenu
 * à partir des données du profil dans data.json.
 */

import { getProfileId } from "./routes.js";
import profiles from "../data.json" with { type: "json" };

// ─── Helpers ─────────────────────────────────────────────────────────────────

const lang = localStorage.getItem("language") || "fr";
const t = (key) =>
  ({
    back: { fr: "← Retour au Trombinoscope", en: "← Back to Trombinoscope" },
    noContent: { fr: "Aucun contenu disponible.", en: "No content available." },
    jumpTo: { fr: "Aller à", en: "Jump to" },
    footer: { fr: "© 2024 cVitea. Tous droits réservés.", en: "© 2024 cVitea. All rights reserved." },
  }[key][lang]);

/** Formate les secondes en mm:ss */
function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

<<<<<<< feature-destiny
const videoTimestamps = active_profile.videoTimestamps || {
    formation: 0,
    experiences: 15,
    realisations: 30,
    contacts: 45
};

// DOM Elements
const video = document.querySelector('#presentation-video');
const audio = document.querySelector('#presentation-audio');
const navLinks = document.querySelectorAll('.nav-link, [data-section]');


/**
 * Synchronise les médias (vidéo et audio) sur un timestamp précis
 * @param {number} timestamp - Le temps en secondes
 */
export function syncMediaToSection(timestamp) {
        if (video) {
        updateVideoTime(video, timestamp);
    }

    if (audio) {
        updateAudioTime(audio, timestamp);
    }
}

/**
 * Met à jour le temps de la vidéo
 * @param {HTMLElement} videoElement - L'élément vidéo
 * @param {number} timestamp - Le temps en secondes
 */
export function updateVideoTime(videoElement, timestamp) {
    if (videoElement && videoElement.readyState > 0) {
        videoElement.currentTime = timestamp;
        videoElement.play().catch(e => console.log("Lecture vidéo bloquée :", e));
    }
}

/**
 * Met à jour le temps de l'audio
 * @param {HTMLElement} audioElement - L'élément audio
 * @param {number} timestamp - Le temps en secondes
 */
export function updateAudioTime(audioElement, timestamp) {
    if (audioElement && audioElement.readyState > 0) {
        audioElement.currentTime = timestamp;
        audioElement.play().catch(e => console.log("Lecture audio bloquée :", e));
    }
}

/**
 * Joue les médias synchronisés
 */
export function playSynchronizedMedia() {
    if (video) video.play();
    if (audio) audio.play();
}

/**
 * Met en pause les médias synchronisés
 */
export function pauseSynchronizedMedia() {
    if (video) video.pause();
    if (audio) audio.pause();
}

export function initAnchorListeners() {
    navLinks.forEach(anchor => {
        anchor.addEventListener("click", (event) => {
            event.preventDefault();
            const section = anchor.getAttribute("data-section") || anchor.innerText.toLowerCase();
            const timestamp = videoTimestamps[section] || 0;
            syncMediaToSection(timestamp);
        });
    });
}

/**
 * Surligne la section active selon le temps de lecture
 * @param {number} currentTime - Temps actuel de la vidéo
 */
export function highlightActiveSection(currentTime) {
    // Define sections with their time ranges
    const sections = [
        { name: 'formation', start: videoTimestamps.formation || 0, end: videoTimestamps.experiences || 15 },
        { name: 'experiences', start: videoTimestamps.experiences || 15, end: videoTimestamps.realisations || 30 },
        { name: 'realisations', start: videoTimestamps.realisations || 30, end: videoTimestamps.contacts || 45 },
        { name: 'contacts', start: videoTimestamps.contacts || 45, end: Infinity }
    ];
    
    const activeSection = sections.find(s => currentTime >= s.start && currentTime < s.end);
    
    // Remove highlight from all nav links
    navLinks.forEach(link => {
        link.classList.remove("active");
    });
    
    // Add highlight to active section
    if (activeSection) {
        const activeLink = document.querySelector(`[data-section="${activeSection.name}"]`);
        if (activeLink) {
            activeLink.classList.add("active");
        }
    }
}


/**
 * Gère le clic sur un profil avec animation
 * @param {Event} event - L'événement de clic
 * @param {string} profileUrl - L'URL du profil
 */
export function handleProfileClick(event, profileUrl) {
    event.preventDefault();
    const card = event.currentTarget;
    card.style.transform = 'scale(0.95)';
    card.style.transition = 'transform 0.2s';
    
    setTimeout(() => {
        window.location.href = profileUrl;
    }, 200);
}

/**
 * Initialise les contrôles de la vidéo collective
 */
export function initCollectiveVideoControls() {
    const teamVideo = document.querySelector('#team-video');
    if (!teamVideo) return;
    
    // Mute by default (browsers block autoplay with sound)
    teamVideo.muted = true;
    
    // Play when scrolled into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                teamVideo.play();
            } else {
                teamVideo.pause();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(teamVideo);
}

/**
 * Définit la durée vidéo pour chaque membre
 * @param {string} memberName - Nom du membre
 * @param {Object} timings - Objet avec les timings { start, end }
 */
export function setMemberVideoDuration(memberName, timings) {
    const memberData = {
        name: memberName,
        start: timings.start,
        end: timings.end,
        duration: timings.end - timings.start
    };
    localStorage.setItem(`member_${memberName}`, JSON.stringify(memberData));
    return memberData;
}

/**
 * Initialise toutes les fonctionnalités de la page
 */
export function initProfilePage() {
    // Initialize anchor listeners
    initAnchorListeners();
    
    // Add timeupdate listener for highlighting
    if (video) {
        video.addEventListener("timeupdate", () => {
            highlightActiveSection(video.currentTime);
        });
        
        // Sync audio when video time changes (seek)
        video.addEventListener("seeked", () => {
            if (audio && Math.abs(audio.currentTime - video.currentTime) > 0.5) {
                audio.currentTime = video.currentTime;
            }
        });
    }
    
    // Sync audio pause/play with video
    if (video && audio) {
        video.addEventListener("play", () => playSynchronizedMedia());
        video.addEventListener("pause", () => pauseSynchronizedMedia());
    }
    
    console.log("Profile page initialized for:", active_profile.name);
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProfilePage);
} else {
    initProfilePage();
}

// Export all functions for use in other files
export {
    videoTimestamps,
    active_profile,
    video,
    audio,
    navLinks
};


=======
/** Récupère l'index de la section active selon le temps vidéo courant */
function getActiveSessionIndex(sections, currentTime) {
  let active = 0;
  for (let i = 0; i < sections.length; i++) {
    if (currentTime >= sections[i].timestamp) active = i;
  }
  return active;
}

// ─── Main ────────────────────────────────────────────────────────────────────

const profile = profiles.profiles.find((p) => p.id === getProfileId());

if (!profile) {
  window.location.href = "../index.html";
} else {
  buildPage(profile);
}

function buildPage(profile) {
  // ── 1. Hero ──────────────────────────────────────────────────────────────

  document.title = `${profile.name} — cVitea`;

  document.getElementById("back-btn").textContent = t("back");
  document.getElementById("profile-avatar").src = profile.photo;
  document.getElementById("profile-avatar").alt = profile.name;
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-job-title").textContent = profile.title[lang];
  document.getElementById("profile-desc").textContent = profile.description[lang];

  const skillsList = document.getElementById("skills-list");
  profile.skills.forEach((skill) => {
    const span = document.createElement("span");
    span.className = "skill-tag";
    span.textContent = skill;
    skillsList.appendChild(span);
  });

  // ── 2. Video ─────────────────────────────────────────────────────────────

  const video = document.getElementById("profile-video");
  document.getElementById("video-source").src = profile.video;
  video.load();

  // ── 3. Sessions ──────────────────────────────────────────────────────────

  const sections = profile.sections;
  const navSections = document.getElementById("nav-sections");
  const tabsContainer = document.getElementById("session-tabs");
  const progressContainer = document.getElementById("session-progress");
  const sessionsPanel = document.getElementById("sessions-panel");
  const contentArea = document.getElementById("section-content-area");

  // Build navbar links + tabs + progress segments + side cards + content panels
  sections.forEach((sec, idx) => {
    const title = sec.title[lang];
    const items = sec.content[lang] || [];

    // ── Navbar link ──────────────────────────────────────────────────────
    const navItem = document.createElement("li");
    const navLink = document.createElement("a");
    navLink.href = "#";
    navLink.className = "nav-link" + (idx === 0 ? " active" : "");
    navLink.textContent = title;
    navLink.dataset.idx = idx;
    navLink.addEventListener("click", (e) => {
      e.preventDefault();
      activateSession(idx);
    });
    navItem.appendChild(navLink);
    navSections.appendChild(navItem);

    // ── Tab (below video) ────────────────────────────────────────────────
    const tab = document.createElement("button");
    tab.className = "session-tab" + (idx === 0 ? " active" : "");
    tab.dataset.idx = idx;
    tab.innerHTML = `${title}<span class="tab-time">${formatTime(sec.timestamp)}</span>`;
    tab.addEventListener("click", () => activateSession(idx));
    tabsContainer.appendChild(tab);

    // ── Progress segment ─────────────────────────────────────────────────
    const seg = document.createElement("div");
    seg.className = "progress-segment" + (idx === 0 ? " active" : "");
    seg.dataset.idx = idx;
    seg.title = `${title} — ${formatTime(sec.timestamp)}`;
    seg.addEventListener("click", () => activateSession(idx));
    progressContainer.appendChild(seg);

    // ── Side session card ────────────────────────────────────────────────
    const card = document.createElement("div");
    card.className = "session-card" + (idx === 0 ? " active" : "");
    card.dataset.idx = idx;

    const previewText = buildPreviewText(items, lang);
    card.innerHTML = `
      <div class="session-card-header">
        <span class="session-card-title">${title}</span>
        <span class="session-timestamp">${formatTime(sec.timestamp)}</span>
      </div>
      <div class="session-card-preview">${previewText}</div>
    `;
    card.addEventListener("click", () => activateSession(idx));
    sessionsPanel.appendChild(card);

    // ── Content panel ────────────────────────────────────────────────────
    const panel = document.createElement("div");
    panel.className = "section-content-panel" + (idx === 0 ? " active" : "");
    panel.dataset.idx = idx;

    const heading = document.createElement("div");
    heading.className = "section-heading";
    heading.innerHTML = `
      <h2>${title}</h2>
      <span class="session-timestamp" style="font-size:0.85rem;">${formatTime(sec.timestamp)}</span>
      <button class="btn btn-outline goto-btn" onclick="window.syncToSession(${sec.timestamp})">
        ▶ ${t("jumpTo")}
      </button>
    `;
    panel.appendChild(heading);

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = t("noContent");
      panel.appendChild(empty);
    } else {
      const grid = document.createElement("div");
      grid.className = "content-cards-grid";
      items.forEach((item) => {
        grid.appendChild(buildContentCard(item));
      });
      panel.appendChild(grid);
    }

    contentArea.appendChild(panel);
  });

  // ── 4. Footer ────────────────────────────────────────────────────────────

  document.getElementById("footer-copy").textContent = t("footer");

  // ── 5. Video time → auto-highlight sessions ───────────────────────────

  video.addEventListener("timeupdate", () => {
    const idx = getActiveSessionIndex(sections, video.currentTime);
    highlightSession(idx);
  });

  // ── 6. First session active by default ──────────────────────────────────

  activateSession(0);
}

// ─── Session activation ───────────────────────────────────────────────────────

function activateSession(idx, seekVideo = true) {
  // Update navbar links
  document.querySelectorAll(".nav-link").forEach((el) => {
    el.classList.toggle("active", +el.dataset.idx === idx);
  });

  // Update tabs
  document.querySelectorAll(".session-tab").forEach((el) => {
    el.classList.toggle("active", +el.dataset.idx === idx);
  });

  // Update progress segments
  document.querySelectorAll(".progress-segment").forEach((el) => {
    const i = +el.dataset.idx;
    el.classList.remove("active", "passed");
    if (i < idx) el.classList.add("passed");
    if (i === idx) el.classList.add("active");
  });

  // Update side cards
  document.querySelectorAll(".session-card").forEach((el) => {
    el.classList.toggle("active", +el.dataset.idx === idx);
  });

  // Update content panels
  document.querySelectorAll(".section-content-panel").forEach((el) => {
    el.classList.toggle("active", +el.dataset.idx === idx);
  });

  // Scroll active card into view (side panel)
  const activeCard = document.querySelector(`.session-card[data-idx="${idx}"]`);
  if (activeCard) activeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });

  // Sync video
  if (seekVideo) {
    const video = document.getElementById("profile-video");
    const sections = profiles.profiles.find((p) => p.id === getProfileId()).sections;
    video.currentTime = sections[idx].timestamp;
    video.play().catch(() => {});
  }
}

/** Highlight without seeking video (called from timeupdate) */
function highlightSession(idx) {
  document.querySelectorAll(".nav-link").forEach((el) => {
    el.classList.toggle("active", +el.dataset.idx === idx);
  });
  document.querySelectorAll(".session-tab").forEach((el) => {
    el.classList.toggle("active", +el.dataset.idx === idx);
  });
  document.querySelectorAll(".progress-segment").forEach((el) => {
    const i = +el.dataset.idx;
    el.classList.remove("active", "passed");
    if (i < idx) el.classList.add("passed");
    if (i === idx) el.classList.add("active");
  });
  document.querySelectorAll(".session-card").forEach((el) => {
    el.classList.toggle("active", +el.dataset.idx === idx);
  });
  document.querySelectorAll(".section-content-panel").forEach((el) => {
    el.classList.toggle("active", +el.dataset.idx === idx);
  });
}

// ─── Content card builder ─────────────────────────────────────────────────────

function buildContentCard(item) {
  const card = document.createElement("div");
  card.className = "content-card";

  let html = "";

  if (item.category) html += `<p class="category-label">${item.category}</p>`;
  if (item.institution) html += `<h4>${item.institution}</h4>`;
  if (item.company) html += `<h4>${item.company}</h4>`;
  if (item.degree) html += `<p class="role">${item.degree}</p>`;
  if (item.role) html += `<p class="role">${item.role}</p>`;
  if (item.title) html += `<h4>${item.title}</h4>`;
  if (item.period) html += `<p class="period">📅 ${item.period}</p>`;
  if (item.description) html += `<p class="desc">${item.description}</p>`;

  if (item.tags && item.tags.length) {
    html += `<div class="tags-row">${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`;
  }

  if (item.image) {
    html += `<img class="project-img" src="${item.image}" alt="${item.title || ""}">`;
  }

  card.innerHTML = html;
  return card;
}

/** Builds a 1-line preview for the side card */
function buildPreviewText(items, lang) {
  if (!items.length) return lang === "fr" ? "Aucun contenu" : "No content";
  const first = items[0];
  return (
    first.institution ||
    first.company ||
    first.title ||
    first.role ||
    (lang === "fr" ? `${items.length} élément(s)` : `${items.length} item(s)`)
  );
}

// ─── Global helpers ───────────────────────────────────────────────────────────
>>>>>>> main

/** Called by the "Jump to" button in the content panel */
window.syncToSession = function (timestamp) {
  const video = document.getElementById("profile-video");
  video.currentTime = timestamp;
  video.play().catch(() => {});
  video.scrollIntoView({ behavior: "smooth", block: "start" });
};

window.toggleLanguage = () => {
  const current = localStorage.getItem("language") || "fr";
  localStorage.setItem("language", current === "fr" ? "en" : "fr");
  window.location.reload();
};
