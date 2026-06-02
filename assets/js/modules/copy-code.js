/*!
 * copy-code.js — wraps every <pre> in a header with COPY button
 */
(function () {
    'use strict';

    window.CIPHER && window.CIPHER.register(function () {
        var blocks = document.querySelectorAll('.post-body pre, .page-body pre');
        if (!blocks.length) return;

        blocks.forEach(function (pre) {
            if (pre.closest('.codeblock')) return;

            var code = pre.querySelector('code');
            var lang = '';
            if (code) {
                var cls = code.className || '';
                var match = cls.match(/language-([\w-]+)/);
                if (match) lang = match[1];
            }

            var wrap = document.createElement('div');
            wrap.className = 'codeblock';
            var head = document.createElement('div');
            head.className = 'codeblock__head';
            head.innerHTML = '<span class="codeblock__lang">' + (lang || 'code') + '</span>';

            var btn = document.createElement('button');
            btn.className = 'codeblock__copy';
            btn.type = 'button';
            btn.textContent = 'COPY';
            btn.addEventListener('click', function () {
                var text = code ? code.textContent : pre.textContent;
                navigator.clipboard.writeText(text).then(function () {
                    btn.dataset.state = 'copied';
                    btn.textContent = 'COPIED';
                    setTimeout(function () {
                        btn.removeAttribute('data-state');
                        btn.textContent = 'COPY';
                    }, 2000);
                });
            });

            head.appendChild(btn);
            pre.parentNode.insertBefore(wrap, pre);
            wrap.appendChild(head);
            wrap.appendChild(pre);
        });
    });
})();
