import profiles from "../data.json" with {type: "json"}
import { openProfile } from './routes.js';

// Language Management
const getLang = () => localStorage.getItem('language') || 'fr';
const setLang = (lang) => {
    localStorage.setItem('language', lang);
    window.location.reload();
};

const lang = getLang();
const bento = document.querySelector('.bento');
const style_profile_info = 'position: absolute; bottom: 0; left: 0; right: 0; padding: var(--spacing-sm); background: linear-gradient(transparent, rgba(0,0,0,0.8)); border-radius: 0 0 var(--radius-md) var(--radius-md);'

// Update Hero Section
const heroTitle = document.querySelector('.hero-title');
const heroSubtitle = document.querySelector('.heroe .text-p');
if (heroTitle && profiles.collective.hero.title[lang]) {
    heroTitle.textContent = profiles.collective.hero.title[lang];
}
if (heroSubtitle && profiles.collective.hero.subtitle[lang]) {
    heroSubtitle.textContent = profiles.collective.hero.subtitle[lang];
}

// Generate Team Title Dynamically
const mainContent = document.querySelector('.main-content');
if (mainContent) {
    const titleContainer = document.createElement('div');
    titleContainer.className = 'center';
    const h2 = document.createElement('h2');
    h2.className = 'title';
    h2.style.fontSize = 'larger';
    h2.textContent = lang === 'fr' ? 'Notre Équipe' : 'Our Team';
    titleContainer.appendChild(h2);
    mainContent.prepend(titleContainer);
}

// Render Profile Bento Grid
if (bento) {
    profiles.profiles.forEach((profile) => {
        const card = document.createElement('div');
        card.className = 'media-container bento-item';
        card.style.position = 'relative';
        card.style.height = '300px';

        card.addEventListener('click', function () {
            openProfile(profile.id);
        })

        const img = document.createElement('img');
        img.src = profile.photo;
        img.alt = profile.name;
        img.className = 'covered-photo';

        const infoDiv = document.createElement('div');
        infoDiv.className = 'profile-info';
        infoDiv.style.cssText = style_profile_info;
        
        const nameHeader = document.createElement('h3');
        nameHeader.style.cssText = 'margin: 0; color: white;';
        nameHeader.textContent = profile.name;

        const titlePara = document.createElement('p');
        titlePara.style.cssText = 'margin: 0; color: var(--text-muted); font-size: 0.875rem;';
        titlePara.textContent = profile.title[lang] || profile.title;

        infoDiv.appendChild(nameHeader);
        infoDiv.appendChild(titlePara);
        card.appendChild(img);
        card.appendChild(infoDiv);
        bento.appendChild(card);
    });
}

// Render Collective Video Section
const collectiveVideoSection = document.querySelector('#collective-video-section');
if (collectiveVideoSection && profiles.collective.video) {
    const videoData = profiles.collective.video;
    collectiveVideoSection.innerHTML = `
        <div class="media-container" style="margin-top: var(--spacing-lg);">
            <div class="center">
                <h2 class="title">${videoData.title[lang]}</h2>
            </div>
            <p class="text-p" style="margin: 0 auto var(--spacing-md); text-align: center;">${videoData.description[lang]}</p>
            <video controls poster="${videoData.thumbnail}" style="width: 100%; border-radius: var(--radius-md);">
                <source src="${videoData.url}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
        </div>
    `;
}

// Footer Rendering
const footer = document.querySelector(".footer")
if (footer) {
    const containerDiv = document.createElement('div');
    containerDiv.classList.add('container');

    const flexedDiv = document.createElement('div');
    flexedDiv.classList.add('flex-around');

    const para = document.createElement('p');
    para.textContent = lang === 'fr' ? '© 2024 cVitea. Tous droits réservés.' : '© 2024 cVitea. All rights reserved.';

    const divLink = document.createElement('div')
    divLink.classList.add('flex-around');
    divLink.style.cssText = 'column-gap : 20px';
    const links = [
        { name: "Twitter", url: "#" },
        { name: "LinkedIn", url: "#" },
        { name: "GitHub", url: "#" }
    ]

    for (let i = 0; i < links.length; i++) {
        const socialLinks = document.createElement('a');
        socialLinks.classList.add('link');
        socialLinks.href = links[i].url;
        socialLinks.textContent = links[i].name;
        divLink.appendChild(socialLinks);
    }
    
    containerDiv.appendChild(flexedDiv);
    flexedDiv.appendChild(para);
    flexedDiv.appendChild(divLink);
    footer.appendChild(containerDiv);
}

// Expose setLang for the UI toggle
window.toggleLanguage = () => {
    const newLang = getLang() === 'fr' ? 'en' : 'fr';
    setLang(newLang);
};

