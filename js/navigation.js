(() => {
    const navigation = document.getElementById('navbarNav');
    const toggle = document.querySelector('.navbar-toggler');
    function closeNavigation() {
        const menu = window.bootstrap?.Collapse.getInstance(navigation);
        if (!menu || toggle.getAttribute('aria-expanded') !== 'true') return;
        // Bootstrap ignores hide() during the opening transition.
        if (navigation.classList.contains('collapsing')) {
            navigation.addEventListener('shown.bs.collapse', () => menu.hide(), { once: true });
        } else {
            menu.hide();
        }
    }
    document.querySelector('.navbar').addEventListener('click', event => {
        if (event.target.closest('a[href]')) closeNavigation();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            closeNavigation();
            toggle.focus();
        }
    });
})();
