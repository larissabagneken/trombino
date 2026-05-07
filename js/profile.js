import { getProfileId } from "./routes.js"
import profiles from "../data.json" with {type : "json"}

const lang = localStorage.getItem('language') || 'fr';
const active_profile = profiles.profiles.find(p => p.id === getProfileId());

if (active_profile) {
    // Update basic info
    const profileName = document.querySelector(".profile");
    if (profileName) profileName.innerText = active_profile.name;

    // We might need to inject more elements if they don't exist in pages/profile.html
    // For now, let's assume we want to show everything in a container
    const container = document.body; // Or a specific container if we add one

    // Render Title & Description
    const header = document.createElement('header');
    header.className = 'container section';
    header.innerHTML = `
    <h1 class="hero-title">${active_profile.name}</h1>

    <h3 class="hero-tag">
        ${active_profile.title[lang]}
    </h3>

    <p class="text-p">
        ${active_profile.description[lang]}
    </p>

    <div class="media-container" style="max-width: 300px; margin-bottom: 2rem;">
        <img 
            src="${active_profile.photo}" 
            alt="${active_profile.name}" 
            style="
                width: 100%;
                border-radius: var(--radius-md);
            "
        >
    </div>

    <div class="media-container" style="margin-top: var(--spacing-md);">
        
        <video
            id="profile-video"
            controls
            poster="${active_profile.photo}"
            style="
                width: 100%;
                border-radius: var(--radius-md);
            "
        >
            <source 
                src="${active_profile.video}" 
                type="video/mp4"
            >

            Votre navigateur ne supporte pas la vidéo.
        </video>

    </div>
`;
    container.appendChild(header);

    // Render Sections
    const sectionsContainer = document.createElement('main');
    sectionsContainer.className = 'container section';
    
    active_profile.sections.forEach(sec => {
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'media-container';
        
        let contentHtml = '';
        const items = sec.content[lang] || [];
        
        items.forEach(item => {
            contentHtml += `<div style="margin-bottom: var(--spacing-md); padding-bottom: var(--spacing-sm); border-bottom: 1px solid var(--border-color);">`;
            if (item.institution) contentHtml += `<h4>${item.institution}</h4>`;
            if (item.company) contentHtml += `<h4>${item.company}</h4>`;
            if (item.degree) contentHtml += `<p><strong>${item.degree}</strong></p>`;
            if (item.role) contentHtml += `<p><strong>${item.role}</strong></p>`;
            if (item.period) contentHtml += `<p style="font-size: 0.875rem; color: var(--text-muted);">${item.period}</p>`;
            if (item.description) contentHtml += `<p class="text-p" style="font-size: 1rem;">${item.description}</p>`;
            if (item.title) contentHtml += `<h4>${item.title}</h4>`;
            if (item.category) contentHtml += `<p style="font-size: 0.75rem; text-transform: uppercase;">${item.category}</p>`;
            if (item.image) contentHtml += `<img src="${item.image}" style="width: 100%; max-width: 400px; border-radius: var(--radius-sm); margin-top: var(--spacing-xs);">`;
            if (item.tags) {
                contentHtml += `<div class="flex" style="gap: 5px; flex-wrap: wrap; margin-top: 5px;">`;
                item.tags.forEach(tag => {
                    contentHtml += `<span style="background: var(--primary); color: white; padding: 2px 8px; border-radius: var(--radius-full); font-size: 0.75rem;">${tag}</span>`;
                });
                contentHtml += `</div>`;
            }
            contentHtml += `</div>`;
        });

        sectionDiv.innerHTML = `
            <h2 style="color: var(--primary); margin-bottom: var(--spacing-sm); cursor: pointer;" onclick="syncMediaToSection(${sec.timestamp})">
                ${sec.title[lang]}
            </h2>
            <div class="section-content">
                ${contentHtml || (lang === 'fr' ? 'Aucun contenu disponible.' : 'No content available.')}
            </div>
        `;
        sectionsContainer.appendChild(sectionDiv);
    });

    container.appendChild(sectionsContainer);

    // Add back button
    const backBtn = document.createElement('div');
    backBtn.className = 'container';
    backBtn.innerHTML = `<a href="../index.html" class="btn btn-outline" style="margin-bottom: var(--spacing-lg);">${lang === 'fr' ? '← Retour au Trombinoscope' : '← Back to Trombinoscope'}</a>`;
    container.prepend(backBtn);
}

/**
 * Synchronise les médias (vidéo et audio) sur un timestamp précis
 */
window.syncMediaToSection = function(timestamp) {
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

// Language toggle exposure
window.toggleLanguage = () => {
    const current = localStorage.getItem('language') || 'fr';
    localStorage.setItem('language', current === 'fr' ? 'en' : 'fr');
    window.location.reload();
};
