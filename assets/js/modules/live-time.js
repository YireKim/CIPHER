/*!
 * live-time.js — updates the sys-bar clock + TX counter every second
 */
(function () {
    'use strict';

    window.CIPHER && window.CIPHER.register(function () {
        var clock = document.querySelector('[data-live="clock"]');
        var tx    = document.querySelector('[data-live="tx-counter"]');
        if (!clock && !tx) return;

        function pad(n) { return n < 10 ? '0' + n : '' + n; }

        function tickKST() {
            // KST = UTC+9
            var now = new Date();
            var k = new Date(now.getTime() + (9 * 60 + now.getTimezoneOffset()) * 60000);
            return pad(k.getHours()) + ':' + pad(k.getMinutes()) + ':' + pad(k.getSeconds());
        }

        function txStamp() {
            var now = new Date();
            var y = String(now.getFullYear()).slice(2);
            var m = pad(now.getMonth() + 1);
            var d = pad(now.getDate());
            return y + m + d;
        }

        function update() {
            if (clock) clock.textContent = 'KST ' + tickKST();
            if (tx)    tx.textContent    = txStamp();
        }

        update();
        setInterval(update, 1000);
    });
})();
