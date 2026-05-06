import { getProfileId } from "./routes.js"
import profiles from "../data.json" with {type : "json"}


const profile = document.querySelector(".profile")

const active_profile = profiles.profiles.find(profile => profile.id === getProfileId());

profile.innerText = active_profile.name

/**
 * Synchronise les médias (vidéo et audio) sur un timestamp précis
 * @param {number} timestamp - Le temps en secondes
 */
export function syncMediaToSection(timestamp) {
    const video = document.querySelector('video');
    const audio = document.querySelector('audio');

    if (video) {
        video.currentTime = timestamp;
        video.play().catch(e => console.log("Lecture vidéo bloquée :", e));
    }
    
    if (audio) {
        audio.currentTime = timestamp;
        audio.play().catch(e => console.log("Lecture audio bloquée :", e));
    }
}



