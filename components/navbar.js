const hamMenu = document.querySelector('.ham-menu');
const navLinks = document.querySelector('.nav-links');
const links = navLinks.querySelectorAll('a');

function openMenu() {
    
    const isOpen = hamMenu.getAttribute('aria-expanded') === 'true';

    navLinks.classList.toggle('is-open', !isOpen);
    hamMenu.setAttribute('aria-expanded', !isOpen);
    hamMenu.setAttribute('aria-label', isOpen ? 'Open navigation menu': 'Close navigation menu');
}

function closeMenu() {
    navLinks.classList.remove('is-open');
    hamMenu.setAttribute('aria-expanded', 'false');
    hamMenu.setAttribute('aria-label', 'Open navigation menu');
}

export function initNavbar() {
    hamMenu.addEventListener('click', openMenu);

    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 767) closeMenu();
    })

    document.addEventListener('click', event => {
        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = hamMenu.contains(event.target);
    
        if (!clickedInsideMenu && !clickedToggle) closeMenu();
    })
}

// Copy Email
// const copyBtn = document.querySelector('.copy-email');

// copyBtn.addEventListener('click', () => {
//     navigator.clipboard.writeText('aniekwechristian21@gmail.com');
// })
