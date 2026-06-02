/*!
 * nav-overlay.js — mobile fullscreen nav
 */
(function () {
    'use strict';

    window.CIPHER && window.CIPHER.register(function () {
        var openBtn  = document.querySelector('[data-nav-open]');
        var closeBtn = document.querySelector('[data-nav-close]');
        var overlay  = document.querySelector('[data-nav-overlay]');
        if (!overlay) return;

        function open() {
            overlay.setAttribute('data-open', 'true');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
        function close() {
            overlay.removeAttribute('data-open');
            overlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        if (openBtn)  openBtn.addEventListener('click', open);
        if (closeBtn) closeBtn.addEventListener('click', close);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay.getAttribute('data-open') === 'true') close();
        });
    });
})();
