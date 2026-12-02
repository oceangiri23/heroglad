const PAGES = [
    'introduction',
    'experience',
    'education',
    'publications',
    'project',
    'certifications',
    'achievements',
];
const DEFAULT_PAGE = 'introduction';
const MOBILE_BREAKPOINT = 768;

// Load a page into the main content area
async function showPage(pageId) {
    if (!PAGES.includes(pageId)) pageId = DEFAULT_PAGE;

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = '<div class="loading"><p>Loading...</p></div>';

    mainContent.innerHTML = await fetchPageContent(pageId);
    updateActiveNavLink(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function fetchPageContent(pageId) {
    try {
        const response = await fetch(`pages/${pageId}.html`);
        if (response.ok) return await response.text();
        throw new Error('Page not found');
    } catch (error) {
        console.error('Error loading page:', error);
        return `
            <div class="page-content">
                <h1>Error</h1>
                <p>Could not load the requested page.</p>
            </div>
        `;
    }
}

function updateActiveNavLink(pageId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageId);
    });
}

// Hamburger menu
function setMenuOpen(open) {
    const navbar = document.querySelector('.navbar');
    const toggle = document.querySelector('.menu-toggle');
    navbar.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
}

function isMenuOpen() {
    return document.querySelector('.navbar').classList.contains('menu-open');
}

function currentPageFromHash() {
    return window.location.hash.replace('#', '') || DEFAULT_PAGE;
}

function init() {
    const toggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');

    toggle.addEventListener('click', event => {
        event.stopPropagation();
        setMenuOpen(!isMenuOpen());
    });

    // Close the menu after a link is chosen
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close when tapping outside the navbar
    document.addEventListener('click', event => {
        if (isMenuOpen() && !navbar.contains(event.target)) setMenuOpen(false);
    });

    // Close with Escape
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') setMenuOpen(false);
    });

    // Reset when going back to desktop width
    window.addEventListener('resize', () => {
        if (window.innerWidth > MOBILE_BREAKPOINT) setMenuOpen(false);
    });

    // Hash-based navigation: links, refresh and back/forward all work
    window.addEventListener('hashchange', () => showPage(currentPageFromHash()));
    showPage(currentPageFromHash());
}

document.addEventListener('DOMContentLoaded', init);
