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
    academicPath: { fr: "Parcours académique", en: "Academic path" },
    hobbies: { fr: "Loisirs", en: "Hobbies" },
    contact: { fr: "Contact", en: "Contact" },
  }[key][lang]);

/** Formate les secondes en mm:ss */
function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

/** Ajuste les chemins locaux car la page est dans /pages/ */
const fixPath = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return "../" + path;
};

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
  document.getElementById("profile-avatar").src = fixPath(profile.photo);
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
  document.getElementById("video-source").src = fixPath(profile.video);
  video.load();

  const summaryEl = document.getElementById("video-summary");
  const videoDescription = profile.videoDescription?.[lang] || profile.description?.[lang] || "";
  const academicSummary = profile.academicSummary?.[lang] || profile.academicSummary || "";
  const hobbiesText = profile.hobbies?.[lang] || profile.hobbies || "";
  const extraText = profile.extraText?.[lang] || profile.extraText || "";
  const audioSrc = profile.audio || "";
  const contact = profile.contact || {};
  const contactParts = [];
  if (contact.email) contactParts.push(contact.email);
  if (contact.phone) contactParts.push(contact.phone);
  if (contact.nationality) contactParts.push(contact.nationality);
  const contactText = contactParts.join(" • ");

  if (summaryEl) {
    summaryEl.innerHTML = "";
    if (videoDescription) {
      const p = document.createElement("p");
      p.className = "summary-text";
      p.textContent = videoDescription;
      summaryEl.appendChild(p);
    }
    if (academicSummary) {
      const p = document.createElement("p");
      p.className = "summary-sub";
      p.textContent = `${t("academicPath")} : ${academicSummary}`;
      summaryEl.appendChild(p);
    }
    if (hobbiesText) {
      const p = document.createElement("p");
      p.className = "summary-sub";
      p.textContent = `${t("hobbies")} : ${hobbiesText}`;
      summaryEl.appendChild(p);
    }
    if (contactText) {
      const p = document.createElement("p");
      p.className = "summary-sub";
      p.textContent = `${t("contact")} : ${contactText}`;
      summaryEl.appendChild(p);
    }
    if (extraText) {
      const p = document.createElement("p");
      p.className = "summary-extra";
      p.textContent = extraText;
      summaryEl.appendChild(p);
    }
    if (audioSrc) {
      const audio = document.createElement("audio");
      audio.controls = true;
      audio.className = "profile-audio";
      const source = document.createElement("source");
      source.src = fixPath(audioSrc);
      const ext = audioSrc.split(".").pop()?.toLowerCase();
      if (ext === "ogg") {
        source.type = "audio/ogg";
      } else if (ext === "mp3" || ext === "mpa") {
        source.type = "audio/mpeg";
      } else if (ext === "m4a") {
        source.type = "audio/mp4";
      }
      audio.appendChild(source);
      summaryEl.appendChild(audio);
    }
    summaryEl.style.display = summaryEl.childElementCount ? "block" : "none";
  }

  // ── 3. Sessions ──────────────────────────────────────────────────────────
  const sections = profile.sections;
  const navSections = document.getElementById("nav-sections");
  const mobileMenu = document.getElementById("mobile-menu"); // Le conteneur du bento
  const tabsContainer = document.getElementById("session-tabs");
  const progressContainer = document.getElementById("session-progress");
  const sessionsPanel = document.getElementById("sessions-panel");
  const contentArea = document.getElementById("section-content-area");

  // Vider le menu mobile au cas où (évite les doublons au refresh)
  if (mobileMenu) mobileMenu.innerHTML = "";

  sections.forEach((sec, idx) => {
    const title = sec.title[lang];
    const items = sec.content[lang] || [];

    // ── Création du lien (Logique commune) ──────────────────────────────────
    const createNavLink = (isMobile = false) => {
      const link = document.createElement("a");
      link.href = "#";
      link.className = "nav-link" + (idx === 0 ? " active" : "");
      link.textContent = title;
      link.dataset.idx = idx;
      link.addEventListener("click", (e) => {
        e.preventDefault();
        activateSession(idx);
        // Si c'est le menu mobile, on le ferme après clic
        if (isMobile && mobileMenu) {
          mobileMenu.classList.remove('open');
          document.getElementById('hamburger-btn').classList.remove('open');
        }
      });
      return link;
    };

    // Ajout à la barre de navigation PC
    const navItem = document.createElement("li");
    navItem.appendChild(createNavLink(false));
    navSections.appendChild(navItem);

    // AJOUT AU MENU BENTO (Mobile)
    if (mobileMenu) {
      mobileMenu.appendChild(createNavLink(true));
    }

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

  // ── 5. Video time sync ──────────────────────────────────────────────────
  let lastIdx = -1;
  video.addEventListener("timeupdate", () => {
    const idx = getActiveSessionIndex(sections, video.currentTime);
    if (idx !== lastIdx) {
      highlightSession(idx, true);
      lastIdx = idx;
    }
  });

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
function highlightSession(idx, shouldPulse = false) {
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

  if (shouldPulse) {
    const videoWrapper = document.querySelector(".video-wrapper");
    if (videoWrapper) {
      videoWrapper.classList.remove("pulse");
      void videoWrapper.offsetWidth;
      videoWrapper.classList.add("pulse");
    }
  }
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
    html += `<img class="project-img" src="${fixPath(item.image)}" alt="${item.title || ""}">`;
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