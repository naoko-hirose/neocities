(function () {
    const NAV_ITEMS = [
        {
            id: 'diary',
            channel: 'CH.01 日記',
            label: '日記',
            href: '/',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="14" y2="11"/></svg>'
        },
        {
            id: 'geemu',
            channel: 'CH.02 ゲーム',
            label: 'ゲーム',
            href: '/geemu/',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="13.5" r="1" fill="currentColor"/><circle cx="18" cy="10.5" r="1" fill="currentColor"/></svg>'
        },
        {
            id: 'terebi',
            channel: 'CH.03 テレビ',
            label: 'テレビ',
            href: '/terebi/',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="3"/><polyline points="17 2 12 7 7 2"/></svg>'
        },
        {
            id: 'hon',
            channel: 'CH.04 本',
            label: '本',
            href: '/hon/',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'
        },
        {
            id: 'shiriizu',
            channel: 'CH.05 シリーズ',
            label: 'シリーズ',
            href: '/shiriizu/',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
        }
    ];

    // In-memory caches for instant repeat & prefetched navigation
    const jsonCache = new Map();
    const pageCache = new Map();
    let navSeq = 0;

    window.naokoFetchJson = function (url) {
        const key = new URL(url, window.location.href).pathname;
        if (!jsonCache.has(key)) {
            const p = fetch(key).then(r => {
                if (!r.ok) throw new Error(`HTTP ${r.status}`);
                return r.json();
            }).catch(err => {
                jsonCache.delete(key);
                throw err;
            });
            jsonCache.set(key, p);
        }
        return jsonCache.get(key);
    };

    function detectPageFromPath(pathname, fallbackBodyPage) {
        if (fallbackBodyPage) return fallbackBodyPage;
        if (pathname.startsWith('/geemu')) return 'geemu';
        if (pathname.startsWith('/terebi')) return 'terebi';
        if (pathname.startsWith('/hon')) return 'hon';
        if (pathname.startsWith('/shiriizu')) return 'shiriizu';
        if (pathname === '/' || pathname === '/index.html') return 'diary';
        return 'notfound';
    }

    function formatClock(date) {
        const days = ['日', '月', '火', '水', '木', '金', '土'];
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        const w = days[date.getDay()];
        const hh = String(date.getHours()).padStart(2, '0');
        const mm = String(date.getMinutes()).padStart(2, '0');
        return `${y}.${m}.${d} (${w}) ${hh}:${mm}`;
    }

    function updateChromeState(pageId, verticalText) {
        const currentNav = NAV_ITEMS.find(item => item.id === pageId);
        const channelText = currentNav ? currentNav.channel : 'ERR // 404';

        const badge = document.querySelector('.channel-badge');
        if (badge) badge.textContent = channelText;

        document.querySelectorAll('.dock-tile').forEach(tile => {
            const isActive = tile.dataset.navId === pageId;
            tile.classList.toggle('is-active', isActive);
            if (isActive) {
                tile.setAttribute('aria-current', 'page');
            } else {
                tile.removeAttribute('aria-current');
            }
        });

        if (verticalText) {
            const vEl = document.querySelector('#vertical-spine .vertical-header');
            if (vEl) vEl.textContent = verticalText;
        }
    }

    function renderChrome(pageId) {
        const shell = document.querySelector('.portable-shell');
        if (!shell) return;

        const currentNav = NAV_ITEMS.find(item => item.id === pageId);
        const channelText = currentNav ? currentNav.channel : 'ERR // 404';

        const statusbar = document.createElement('header');
        statusbar.className = 'sys-statusbar';
        statusbar.innerHTML = `
            <div class="sys-left">
                <span class="led-dot" aria-hidden="true"></span>
                <span class="signal-bars" aria-hidden="true">
                    <span></span><span></span><span></span><span></span>
                </span>
                <span class="carrier-tag">NAOKO-OS</span>
                <span class="channel-badge">${channelText}</span>
            </div>
            <div class="sys-right">
                <a class="mobile-profile-jump" href="#sidebar">PROFILE</a>
                <span class="sys-clock" id="sys-clock">${formatClock(new Date())}</span>
                <span class="battery-icon" aria-label="Battery full" title="Battery 100%">
                    <span></span><span></span><span></span>
                </span>
            </div>
        `;

        const dock = document.createElement('nav');
        dock.className = 'home-dock';
        dock.setAttribute('aria-label', 'メインメニュー');
        const navLinks = NAV_ITEMS.map(item => {
            const activeClass = item.id === pageId ? ' is-active' : '';
            const ariaCurrent = item.id === pageId ? ' aria-current="page"' : '';
            return `<a class="dock-tile${activeClass}" data-nav-id="${item.id}" href="${item.href}"${ariaCurrent}>${item.icon}<span>${item.label}</span></a>`;
        }).join('');

        dock.innerHTML = `
            <div class="dock-nav">${navLinks}</div>
            <div class="dock-external">
                <a class="ext-chip" href="https://vndb.org/u213155" target="_blank" rel="noopener noreferrer">vndb ↗</a>
                <a class="ext-chip" href="https://steamcommunity.com/id/naoko6124/" target="_blank" rel="noopener noreferrer">steam ↗</a>
            </div>
        `;

        const footer = document.createElement('footer');
        footer.className = 'shell-footer';
        footer.innerHTML = `
            <div class="footer-hints">
                <span class="speaker-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
                <span class="hide-mobile"><span class="keycap">HOME</span> なおこの部屋</span>
                <span>NAOKO PORTABLE</span>
            </div>
            <button type="button" class="top-btn" id="scroll-top-btn">▲ TOP</button>
        `;

        shell.prepend(dock);
        shell.prepend(statusbar);
        shell.append(footer);

        const clockEl = document.getElementById('sys-clock');
        if (clockEl) {
            setInterval(() => {
                clockEl.textContent = formatClock(new Date());
            }, 15000);
        }

        const topBtn = document.getElementById('scroll-top-btn');
        if (topBtn) {
            topBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    function loadSidebar() {
        const sidebar = document.getElementById('sidebar');
        if (!sidebar) return;

        const existingVertical = sidebar.querySelector('.vertical-header');
        const verticalText = existingVertical ? existingVertical.textContent.trim() : 'なおこ';

        fetch('/profile.html')
            .then(response => response.text())
            .then(html => {
                sidebar.innerHTML = html;

                const spine = sidebar.querySelector('#vertical-spine');
                if (spine) {
                    const v = document.createElement('div');
                    v.className = 'vertical-header';
                    v.textContent = verticalText;
                    spine.appendChild(v);
                }

                window.naokoFetchJson('/geemu/data.json')
                    .then(d => {
                        const el = document.getElementById('game-count');
                        if (el && Array.isArray(d.played)) el.textContent = d.played.length;
                    })
                    .catch(() => {});

                window.naokoFetchJson('/terebi/data.json')
                    .then(d => {
                        const el = document.getElementById('tv-count');
                        if (el && Array.isArray(d.completed)) el.textContent = d.completed.length;
                    })
                    .catch(() => {});

                window.naokoFetchJson('/hon/data.json')
                    .then(d => {
                        const el = document.getElementById('book-count');
                        if (el && Array.isArray(d.completed)) el.textContent = d.completed.length;
                    })
                    .catch(() => {});
            })
            .catch(() => {});
    }

    // ============================================================
    // PJAX SOFT NAVIGATION — Zero Blank-Screen Page Switching
    // ============================================================

    function isSoftNavEligible(anchor) {
        if (!anchor || !anchor.href) return false;
        if (anchor.hasAttribute('download')) return false;
        const target = anchor.getAttribute('target');
        if (target && target !== '_self') return false;

        let url;
        try {
            url = new URL(anchor.href, window.location.href);
        } catch (_) {
            return false;
        }

        if (url.origin !== window.location.origin) return false;
        if (url.pathname.startsWith('/portfolio')) return false;

        // Same-page hash link -> let browser scroll naturally
        if (
            url.pathname === window.location.pathname &&
            url.search === window.location.search &&
            url.hash
        ) {
            return false;
        }

        return true;
    }

    function fetchPageHtml(urlString) {
        const u = new URL(urlString, window.location.href);
        const key = u.pathname + u.search;
        if (!pageCache.has(key)) {
            const p = fetch(key, { headers: { 'X-Requested-With': 'naoko-pjax' } })
                .then(res => res.text())
                .catch(err => {
                    pageCache.delete(key);
                    throw err;
                });
            pageCache.set(key, p);
        }
        return pageCache.get(key);
    }

    function ensureStylesheets(doc) {
        const existing = new Set(
            Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
                .map(el => new URL(el.href, window.location.href).pathname)
        );
        const waits = [];
        doc.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
            const href = link.getAttribute('href');
            if (!href) return;
            const resolved = new URL(href, window.location.href).pathname;
            if (existing.has(resolved)) return;

            const newLink = document.createElement('link');
            newLink.rel = 'stylesheet';
            newLink.href = resolved;
            waits.push(new Promise(resolve => {
                newLink.addEventListener('load', resolve, { once: true });
                newLink.addEventListener('error', resolve, { once: true });
            }));
            document.head.appendChild(newLink);
        });
        return Promise.all(waits);
    }

    async function navigateSoft(urlString, { pushState = true } = {}) {
        const targetUrl = new URL(urlString, window.location.href);
        const mySeq = ++navSeq;

        try {
            const html = await fetchPageHtml(targetUrl.href);
            if (mySeq !== navSeq) return;

            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const incomingMain = doc.querySelector('main.lcd-screen');
            const currentMain = document.querySelector('main.lcd-screen');

            if (!incomingMain || !currentMain) {
                window.location.href = targetUrl.href;
                return;
            }

            await ensureStylesheets(doc);
            if (mySeq !== navSeq) return;

            // Update URL BEFORE executing page scripts so relative fetches & searchParams match
            if (pushState) {
                history.pushState({ pjax: true }, '', targetUrl.pathname + targetUrl.search + targetUrl.hash);
            }

            const pageId = detectPageFromPath(targetUrl.pathname, doc.body && doc.body.dataset ? doc.body.dataset.page : '');
            const incomingVertical = doc.querySelector('.vertical-header');
            const verticalText = incomingVertical ? incomingVertical.textContent.trim() : 'なおこ';

            document.title = doc.title || 'なおこ';
            document.body.dataset.page = pageId;
            updateChromeState(pageId, verticalText);

            // Swap only the main LCD screen with a crisp subtle handheld transition
            const importedMain = document.importNode(incomingMain, true);
            importedMain.classList.add('lcd-enter');
            currentMain.replaceWith(importedMain);

            // Clean up previous dynamic page scripts and execute incoming page scripts
            document.querySelectorAll('script[data-pjax-script="true"]').forEach(s => s.remove());
            doc.querySelectorAll('body script').forEach(oldScript => {
                const src = oldScript.getAttribute('src');
                if (src && src.includes('profile.js')) return;
                const s = document.createElement('script');
                s.dataset.pjaxScript = 'true';
                if (src) {
                    s.src = src;
                } else {
                    s.textContent = oldScript.textContent;
                }
                document.body.appendChild(s);
            });

            if (targetUrl.hash) {
                const targetEl = document.getElementById(targetUrl.hash.slice(1));
                if (targetEl) {
                    targetEl.scrollIntoView();
                }
            } else if (window.scrollY > 40) {
                window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
            }
        } catch (_) {
            window.location.href = targetUrl.href;
        }
    }

    function bindSoftNavigation() {
        // Prefetch on hover / touchstart for 0ms switches
        function handlePrefetch(e) {
            const anchor = e.target && e.target.closest ? e.target.closest('a') : null;
            if (!isSoftNavEligible(anchor)) return;
            fetchPageHtml(anchor.href).catch(() => {});
        }
        document.addEventListener('pointerenter', handlePrefetch, true);
        document.addEventListener('touchstart', handlePrefetch, { passive: true, capture: true });

        // Intercept internal clicks
        document.addEventListener('click', e => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                return;
            }
            const anchor = e.target && e.target.closest ? e.target.closest('a') : null;
            if (!isSoftNavEligible(anchor)) return;

            const dest = new URL(anchor.href, window.location.href);
            // Clicking the already-active page without a hash just scrolls to top smoothly
            if (
                dest.pathname === window.location.pathname &&
                dest.search === window.location.search &&
                !dest.hash
            ) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            e.preventDefault();
            navigateSoft(dest.href, { pushState: true });
        });

        // Support browser Back / Forward buttons
        window.addEventListener('popstate', () => {
            navigateSoft(window.location.href, { pushState: false });
        });
    }

    function init() {
        const pageId = detectPageFromPath(window.location.pathname, document.body && document.body.dataset ? document.body.dataset.page : '');
        renderChrome(pageId);
        loadSidebar();
        bindSoftNavigation();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
