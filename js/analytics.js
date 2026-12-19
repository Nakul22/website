// Use the existing GA4 stream only on the public site. Skip local previews.
(() => {
    if (!['nakulg.com', 'www.nakulg.com'].includes(location.hostname)) return;

    const measurementId = 'G-37ETKD1P5L';
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', measurementId, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(tag);

    // Only the homepage has custom events. Leave standard downloads and
    // outbound clicks to GA4 enhanced measurement.
    if (!document.querySelector('#research')) return;

    function trackLink(event) {
        if (event.type === 'auxclick' && event.button !== 1) return;
        const link = event.target.closest('a[href]');
        if (!link || event.defaultPrevented) return;

        const item = link.closest('.publication-item');
        const label = link.getAttribute('aria-label') || link.textContent.trim();
        if (item) {
            const name = item.querySelector('.pub-title').textContent.split(':')[0];
            const venue = item.querySelector('.pub-venue strong').textContent;
            gtag('event', 'publication_click', {
                content_name: `${name} (${venue})`.slice(0, 100),
                resource_type: label
            });
        } else if (link.closest('.navbar')) {
            gtag('event', 'navigation_click', { section_name: link.hash.slice(1) });
        } else if (link.closest('.social-icons, #publications')) {
            gtag('event', 'profile_click', {
                content_name: link.closest('#publications') ? 'Google Scholar' : label,
                section_name: link.closest('#publications') ? 'publications' : 'profile'
            });
        } else if (link.closest('#awards')) {
            gtag('event', 'award_click', { content_name: label });
        } else if (link.closest('#news')) {
            gtag('event', 'news_click', { content_name: label });
        }
    }
    document.addEventListener('click', trackLink);
    document.addEventListener('auxclick', trackLink);
    document.querySelector('.news-toggle').addEventListener('click', event => {
        if (event.currentTarget.getAttribute('aria-expanded') === 'true') {
            gtag('event', 'news_expand');
        }
    });

    // Count each section once after one continuous second in a visible tab.
    if (!('IntersectionObserver' in window)) return;
    const timers = new Map();
    const observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
            clearTimeout(timers.get(target));
            timers.delete(target);
            if (!isIntersecting || document.hidden) continue;
            timers.set(target, setTimeout(() => {
                timers.delete(target);
                if (document.hidden) return;
                gtag('event', 'section_view', { section_name: target.id });
                observer.unobserve(target);
                remaining.delete(target);
            }, 1000));
        }
    }, { rootMargin: '-90px 0px -60px' });
    const remaining = new Set(document.querySelectorAll('main section[id]'));
    function watchSections() {
        observer.disconnect();
        timers.forEach(timer => clearTimeout(timer));
        timers.clear();
        if (!document.hidden) remaining.forEach(section => observer.observe(section));
    }
    document.addEventListener('visibilitychange', watchSections);
    watchSections();
})();
