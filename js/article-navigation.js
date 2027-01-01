document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Architecture
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        const backdrop = document.createElement('div');
        backdrop.className = 'mobile-nav-backdrop';
        document.body.appendChild(backdrop);
        const mobile = window.matchMedia('(max-width: 767px)');
        const syncMenu = () => {
            const open = mobile.matches && navLinks.classList.contains('open');
            menuToggle.classList.toggle('active', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
            backdrop.classList.toggle('visible', open);
            document.body.classList.toggle('mobile-menu-open', open);
            navLinks.inert = mobile.matches && !open;
        };
        const closeMenu = () => {
            navLinks.classList.remove('open');
            syncMenu();
        };
        new MutationObserver(syncMenu).observe(navLinks, {attributes:true, attributeFilter:['class']});
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            syncMenu();
        });
        backdrop.addEventListener('click', closeMenu);
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && mobile.matches && navLinks.classList.contains('open')) {
                closeMenu(); menuToggle.focus();
            }
        });
        mobile.addEventListener('change', closeMenu);
        syncMenu();
    }

    // Software dropdown: click toggles open/closed on desktop and mobile.
    const softwareMenu = document.querySelector('.software-menu');
    const softwareToggle = document.querySelector('.software-menu-toggle');
    const softwareDropdown = document.querySelector('.software-dropdown');

    if (softwareMenu && softwareToggle && softwareDropdown) {
        const closeSoftwareMenu = () => {
            softwareMenu.classList.remove('open');
            softwareToggle.setAttribute('aria-expanded', 'false');
            const remoteMenu = softwareMenu.querySelector('.remote-submenu-menu');
            const remoteToggle = softwareMenu.querySelector('.remote-submenu-toggle');
            if (remoteMenu) remoteMenu.classList.remove('open');
            if (remoteToggle) remoteToggle.setAttribute('aria-expanded', 'false');
        };

        const remoteMenu = softwareMenu.querySelector('.remote-submenu-menu');
        const remoteToggle = softwareMenu.querySelector('.remote-submenu-toggle');
        if (remoteMenu && remoteToggle) {
            remoteToggle.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                const isOpen = remoteMenu.classList.toggle('open');
                remoteToggle.setAttribute('aria-expanded', String(isOpen));
            });
        }

        softwareToggle.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            const shouldOpen = !softwareMenu.classList.contains('open');
            closeSoftwareMenu();
            if (shouldOpen) {
                softwareMenu.classList.add('open');
                softwareToggle.setAttribute('aria-expanded', 'true');
            }
        });

        softwareDropdown.addEventListener('click', (event) => {
            if (event.target.closest('a')) {
                closeSoftwareMenu();
                if (navLinks) navLinks.classList.remove('open');
                if (menuToggle) menuToggle.classList.remove('active');
            }
        });

        document.addEventListener('click', (event) => {
            if (!softwareMenu.contains(event.target)) closeSoftwareMenu();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeSoftwareMenu();
                if (!window.matchMedia('(max-width: 767px)').matches) softwareToggle.focus();
            }
        });
    }


 const nav = document.querySelector('.nav-links');
 if(nav) nav.addEventListener('click', e => { if(e.target.closest('a') && window.matchMedia('(max-width:767px)').matches) nav.classList.remove('open'); });
});
