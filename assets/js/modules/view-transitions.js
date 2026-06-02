/*!
 * view-transitions.js — opt-in cross-page transitions for same-origin links
 */
(function () {
    'use strict';

    window.CIPHER && window.CIPHER.register(function () {
        if (!document.startViewTransition) return;

        document.addEventListener('click', function (e) {
            var a = e.target.closest('a[href]');
            if (!a) return;

            var href = a.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

            try {
                var url = new URL(href, location.href);
                if (url.origin !== location.origin) return;
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                if (a.target && a.target !== '_self') return;
            } catch (err) { return; }

            e.preventDefault();
            document.startViewTransition(function () {
                location.href = href;
            });
        });
    });
})();
