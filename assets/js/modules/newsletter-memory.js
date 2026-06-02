/*!
 * newsletter-memory.js — per-browser "already subscribed" memory.
 *
 * Ghost can only verify subscription status server-side for currently
 * logged-in members; anonymous repeat visitors look identical to
 * first-timers. This module fills that gap with a localStorage flag:
 * once a signup form on this browser reports success (Ghost adds a
 * .success class to the form element), we suppress every
 * [data-newsletter] block on subsequent visits — permanently.
 *
 * No TTL: the escape-hatch button (rendered in the hidden block's
 * slot) is the recovery path for users who never confirmed their
 * magic link, changed their mind, or want to re-subscribe. A timed
 * re-show would just annoy actual subscribers without helping anyone
 * the recall button doesn't already help.
 */
(function () {
    'use strict';

    var KEY = 'cipher-nl-sub';

    function read() {
        try { return window.localStorage.getItem(KEY); }
        catch (e) { return null; }
    }
    function write() {
        try { window.localStorage.setItem(KEY, String(Date.now())); }
        catch (e) { /* private mode / quota — silent */ }
    }
    function clear() {
        try { window.localStorage.removeItem(KEY); }
        catch (e) { /* */ }
    }

    function recallLabel() {
        return document.documentElement.lang === 'ko'
            ? '// 뉴스레터 안내 다시 보기'
            : '// SHOW SUBSCRIBE PROMPT AGAIN';
    }

    function armSuccessWatcher(section) {
        var form = section.querySelector('[data-members-form]');
        if (!form) return;
        var obs = new MutationObserver(function () {
            if (form.classList.contains('success')) {
                write();
                obs.disconnect();
            }
        });
        obs.observe(form, { attributes: true, attributeFilter: ['class'] });
    }

    function hideSection(section) {
        section.hidden = true;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'newsletter-recall';
        btn.textContent = recallLabel();
        section.parentNode.insertBefore(btn, section.nextSibling);

        btn.addEventListener('click', function () {
            clear();
            section.hidden = false;
            btn.remove();
            armSuccessWatcher(section);
        });
    }

    window.CIPHER && window.CIPHER.register(function () {
        var sections = document.querySelectorAll('[data-newsletter]');
        if (!sections.length) return;

        var subscribed = !!read();

        sections.forEach(function (section) {
            if (subscribed) {
                hideSection(section);
            } else {
                armSuccessWatcher(section);
            }
        });
    });
})();
