// ==UserScript==
// @name         Hide Instagram Ads and Suggested Posts
// @namespace    https://github.com/Hawk-Song/scripts
// @version      1.1
// @description  Hides Instagram posts with "Ad", "Follow" or "Suggested for you"
// @homepageURL  https://github.com/Hawk-Song/scripts
// @supportURL   https://github.com/Hawk-Song/scripts/issues
// @match        https://www.instagram.com/
// @match        https://www.instagram.com/?*
// @exclude      https://www.instagram.com/?variant=following*
// @run-at       document-start
// @grant        none
// @license      GPL-3.0-or-later
// @downloadURL  https://raw.githubusercontent.com/Hawk-Song/scripts/main/hide-instagram-ads-and-suggested-posts.user.js
// @updateURL    https://raw.githubusercontent.com/Hawk-Song/scripts/main/hide-instagram-ads-and-suggested-posts.user.js
// ==/UserScript==
// Based on https://greasyfork.org/scripts/595719 (v1.1, GPL-3.0-or-later)

(function() {
    'use strict';

    const isSuggested = node => {
        const buttons = node.querySelectorAll('div[role="button"]');
        const spans = node.querySelectorAll('span');

        for (const button of buttons) {
            // if (button.innerText === 'Follow') return true;
            if (button.innerText === 'Use the app') return true;
        }
        

        for (const span of spans) {
            if (span.innerText === 'Suggested for you' || span.innerText === 'Suggested Posts') return true
        }

        return false;
    }

    const isAd = node => {
        const spans = node.querySelectorAll('span');

        for (const span of spans) {
            if (span.innerText === 'Ad') return true;
        }

        return false;
    }

    const hideUnwanted = (nodes) => {
        for (const node of nodes) {
            if (node.nodeType === Node.ELEMENT_NODE) {
                if (node.matches('article')) {
                    if (isSuggested(node)) {
                        node.style.visibility = 'hidden';
                        node.style.height = '0';
                    } else if (isAd(node)) {
                        node.style.visibility = 'hidden';
                        node.style.height = '0';
                    }
                }
            }
        }
    }

    const cb = (mutationsList) => {
        for (const mutation of mutationsList) {
            hideUnwanted(mutation.addedNodes);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        if (location.pathname === '/') {
            const observer = new MutationObserver(cb);
            observer.observe(document.body, { childList: true, subtree: true });

            setInterval(() => hideUnwanted(document.querySelectorAll('article')), 500);
        }
    });
})();
