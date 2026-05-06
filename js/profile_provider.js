import profiles from "../data.json" with {type: "json"}
import { openProfile } from './routes.js';

const bento = document.querySelector('.bento');
const profile = profiles.profiles;
const section = document.querySelector('.grid');

const home = (profiler) => {

    return `
        <div class="media-container bento-item" style="position: relative; height: 300px;">
            <img src="${profiler.photo}" alt="${profiler.name}" class="covered-photo" />
            <div class="profile-info" style="${style_profile_info}">
                <h3 style="margin: 0; color: white;">${profiler.name}</h3>
                <p style="margin: 0; color: var(--text-muted); font-size: 0.875rem;">${profiler.title}</p>
            </div>
        </div>
`
}

const style_profile_info = 'position: absolute; bottom: 0; left: 0; right: 0; padding: var(--spacing-sm); background: linear-gradient(transparent, rgba(0,0,0,0.8)); border-radius: 0 0 var(--radius-md) var(--radius-md);'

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
    titlePara.textContent = profile.title;

    infoDiv.appendChild(nameHeader);
    infoDiv.appendChild(titlePara);
    card.appendChild(img);
    card.appendChild(infoDiv);
    bento.appendChild(card);
});



const footer = document.querySelector(".footer")

const containerDiv = document.createElement('div');
containerDiv.classList.add('container');

const flexedDiv = document.createElement('div');
flexedDiv.classList.add('flex-around');

const para = document.createElement('p');
para.textContent = '© 2024 cVitea. All rights reserved.';

const divLink = document.createElement('div')
divLink.classList.add('flex-around');
divLink.style.cssText = 'column-gap : 20px';
const links = [
    {
        name: "Twitter",
        url: "#"
    },
    {
        name: "LinkedIn",
        url: "#"
    },
    {
        name: "GitHub",
        url: "#"
    }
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
