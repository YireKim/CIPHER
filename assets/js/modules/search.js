/*!
 * search.js — fullscreen search via Ghost Content API
 * Pulls posts on first open and filters client-side.
 */
(function () {
    'use strict';

    window.CIPHER && window.CIPHER.register(function () {
        var trigger = document.querySelector('[data-search-open]');
        var modal   = document.querySelector('[data-search-modal]');
        var input   = document.querySelector('[data-search-input]');
        var list    = document.querySelector('[data-search-list]');
        if (!modal || !input) return;

        var index = null;
        var loaded = false;

        function open() {
            modal.setAttribute('data-open', 'true');
            document.body.style.overflow = 'hidden';
            setTimeout(function () { input.focus(); }, 50);
            if (!loaded) load();
        }
        function close() {
            modal.removeAttribute('data-open');
            document.body.style.overflow = '';
            input.value = '';
            render([]);
        }

        function load() {
            // Primary source: hidden <a> per post inside #cipher-search-index,
            // emitted by default.hbs via {{#get "posts"}} → {{#foreach posts}}.
            // Using href="{{url}}" + data-* attrs avoids JSON parsing and any
            // context-switching footguns with Handlebars/Ghost helpers.
            var holder = document.getElementById('cipher-search-index');
            if (holder) {
                var anchors = holder.querySelectorAll('a[href]');
                if (anchors.length) {
                    index = Array.from(anchors).map(function (a) {
                        return {
                            url:     a.getAttribute('href') || '',
                            title:   a.dataset.title || '',
                            channel: a.dataset.channel || ''
                        };
                    }).filter(function (p) {
                        // Drop entries whose href didn't resolve to a real post URL
                        // (e.g. "/" or empty — happens if Ghost helpers misfire).
                        return p.url && p.title && p.url !== '/' && p.url !== '';
                    });
                    if (index.length) {
                        loaded = true;
                        render(index.slice(0, 8));
                        return;
                    }
                }
            }

            // Fallback: scrape already-rendered post cards on the current page.
            var nodes = document.querySelectorAll('article[data-channel]');
            index = Array.from(nodes).slice(0, 30).map(function (el) {
                var link = el.querySelector('a[href]');
                var title = el.querySelector('.card__title, .featured__title');
                return link && title ? {
                    url: link.getAttribute('href'),
                    title: title.textContent.trim(),
                    channel: el.getAttribute('data-channel') || ''
                } : null;
            }).filter(Boolean);
            loaded = true;
            render(index.slice(0, 8));
        }

        function escapeHtml(s) {
            return String(s == null ? '' : s)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function render(items) {
            if (!list) return;
            if (!items.length) {
                list.innerHTML = '<p class="search-modal__empty">// SIGNAL_NOT_FOUND</p>';
                return;
            }
            list.innerHTML = items.map(function (p) {
                return '<a class="search-result" href="' + escapeHtml(p.url) + '">'
                    +    '<span class="search-result__tx">→</span>'
                    +    '<span class="search-result__title">' + escapeHtml(p.title) + '</span>'
                    +    '<span class="search-result__channel">' + escapeHtml(p.channel) + '</span>'
                    +  '</a>';
            }).join('');
        }

        var debounce;
        input.addEventListener('input', function (e) {
            clearTimeout(debounce);
            var q = e.target.value.trim().toLowerCase();
            debounce = setTimeout(function () {
                if (!q) return render(index ? index.slice(0, 8) : []);
                render((index || []).filter(function (p) {
                    return p.title.toLowerCase().indexOf(q) !== -1
                        || p.channel.toLowerCase().indexOf(q) !== -1;
                }));
            }, 150);
        });

        if (trigger) trigger.addEventListener('click', function (e) {
            e.preventDefault();
            open();
        });
        document.addEventListener('keydown', function (e) {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); open(); }
            if (e.key === 'Escape' && modal.getAttribute('data-open') === 'true') close();
        });

        // Backdrop click closes (only when click target IS the backdrop element)
        modal.addEventListener('click', function (e) {
            if (e.target === modal) close();
        });

        // Explicit close button
        var closeBtn = document.querySelector('[data-search-close]');
        if (closeBtn) closeBtn.addEventListener('click', close);
    });
})();
