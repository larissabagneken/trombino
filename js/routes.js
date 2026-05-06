/**
 * Redirige vers la page de profil en stockant l'ID dans le localStorage
 */
export function openProfile(id) {
    localStorage.setItem('selectedProfileId', id);
    window.location.href = './pages/profile.html';
}

/**
 * Récupère l'ID du profil stocké
 */
export function getProfileId() {
    const id = localStorage.getItem('selectedProfileId');
    if (!id) {
        console.error("Aucun profil sélectionné");
        window.location.href = '../index.html';
    }
    return id;
}

