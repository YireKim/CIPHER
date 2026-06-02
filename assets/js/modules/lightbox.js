/*!
 * lightbox.js — fullscreen image viewer for Visual-template posts.
 * Click any image inside .post--visual → opens in a native <dialog>.
 * ESC or backdrop click closes. No dependencies.
 */
(function () {
    'use strict';

    window.CIPHER && window.CIPHER.register(function () {
        var visual = document.querySelector('.post--visual');
        if (!visual) return;

        function open(src, alt) {
            var dialog = document.createElement('dialog');
            dialog.className = 'lightbox';
            dialog.innerHTML =
                '<button class="lightbox__close" type="button" aria-label="Close">✕ CLOSE</button>' +
                '<img class="lightbox__img" alt="" />';

            var img = dialog.querySelector('.lightbox__img');
            img.src = src;
            img.alt = alt || '';

            function close() {
                dialog.close();
                dialog.remove();
            }

            dialog.querySelector('.lightbox__close').addEventListener('click', close);
            dialog.addEventListener('click', function (e) {
                if (e.target === dialog) close();
            });
            dialog.addEventListener('cancel', function (e) {
                e.preventDefault();
                close();
            });

            document.body.appendChild(dialog);
            if (typeof dialog.showModal === 'function') {
                dialog.showModal();
            } else {
                dialog.setAttribute('open', '');
            }
        }

        visual.addEventListener('click', function (e) {
            var img = e.target.closest('img');
            if (!img) return;
            if (img.closest('.ico-lock, .brand__mark')) return;
            if (img.closest('a[href]')) return;

            e.preventDefault();
            open(img.currentSrc || img.src, img.alt);
        });
    });
})();
