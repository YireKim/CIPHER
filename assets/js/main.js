/*!
 * CIPHER · main.js
 * Entry point — modules are concatenated after this file by Gulp.
 * Each module calls window.CIPHER.register(fn) to enqueue itself;
 * boot() runs all registered fns once DOM is ready.
 */
(function () {
    'use strict';

    window.CIPHER = window.CIPHER || {};

    // Define register FIRST, before any module IIFE in the bundle runs.
    window.CIPHER.register = function (fn) {
        (window.CIPHER._modules = window.CIPHER._modules || []).push(fn);
    };

    function boot() {
        var modules = window.CIPHER._modules || [];
        modules.forEach(function (fn) {
            try { fn(); } catch (e) { console.error('[CIPHER]', e); }
        });
    }

    // With <script defer>, by the time this IIFE runs the document is already
    // parsed (readyState === 'interactive'), so the else branch fires.
    // We MUST defer boot to the next tick so the concatenated module IIFEs
    // below us have a chance to call register() before boot iterates the list.
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        setTimeout(boot, 0);
    }
})();
