/*!
 * theme-toggle.js — light/dark switch with localStorage + view transitions
 */
(function () {
    'use strict';

    window.CIPHER && window.CIPHER.register(function () {
        var KEY = 'cipher-theme';
        var btn = document.querySelector('[data-theme-toggle]');
        if (!btn) return;

        function apply(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            try { localStorage.setItem(KEY, theme); } catch (e) {}
        }

        btn.addEventListener('click', function () {
            var current = document.documentElement.getAttribute('data-theme') || 'light';
            var next    = current === 'dark' ? 'light' : 'dark';

            if (document.startViewTransition) {
                document.startViewTransition(function () { apply(next); });
            } else {
                apply(next);
            }
        });
    });
})();
