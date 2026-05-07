import { getProfileId } from "./routes.js"
import profiles from "../data.json" with {type : "json"}


const profile = document.querySelector(".profile")

const active_profile = profiles.profiles.find(profile => profile.id === getProfileId());

profile.innerText = active_profile.name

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




