/* ============================================
   ABBVIE CLONE - SHARED JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Page load animation
    document.body.classList.add('page-loaded');

    // ===== NAVIGATION =====
    const nav = document.getElementById('mainNav');
    const backToTop = document.getElementById('backToTop');
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    const searchOpen = document.getElementById('searchOpen');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const navBackdrop = document.getElementById('navBackdrop');

    // Sticky nav shadow on scroll
    window.addEventListener('scroll', () => {
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
        if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 600);
    });

    // Back to top
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Hamburger menu
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            if (mobileNav.style.display === 'block') {
                mobileNav.classList.remove('open');
                setTimeout(() => { mobileNav.style.display = 'none'; }, 400);
            } else {
                mobileNav.style.display = 'block';
                requestAnimationFrame(() => {
                    mobileNav.classList.add('open');
                });
            }
        });
    }

    // Search overlay
    if (searchOpen && searchOverlay && searchClose) {
        searchOpen.addEventListener('click', () => {
            searchOverlay.classList.add('open');
            setTimeout(() => searchInput?.focus(), 300);
        });

        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('open');
        });
    }

    // ===== MEGA MENU CLICK BEHAVIOR =====
    const navItems = document.querySelectorAll('.nav-links > li');
    let activeMegaMenu = null;

    function closeAllMegaMenus() {
        document.querySelectorAll('.mega-menu.open').forEach(menu => {
            menu.classList.remove('open');
        });
        navItems.forEach(item => item.classList.remove('mega-active'));
        if (navBackdrop) navBackdrop.classList.remove('visible');
        activeMegaMenu = null;
    }

    navItems.forEach(item => {
        const megaMenu = item.querySelector('.mega-menu');
        const navLink = item.querySelector(':scope > a');
        if (!megaMenu || !navLink) return;

        // Click nav link to toggle mega-menu
        navLink.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (megaMenu.classList.contains('open')) {
                closeAllMegaMenus();
            } else {
                closeAllMegaMenus();
                megaMenu.classList.add('open');
                item.classList.add('mega-active');
                if (navBackdrop) navBackdrop.classList.add('visible');
                activeMegaMenu = megaMenu;
            }
        });

        // Close button inside mega-menu
        const closeBtn = megaMenu.querySelector('.mega-menu-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeAllMegaMenus();
            });
        }
    });

    // Close mega-menu when clicking backdrop
    if (navBackdrop) {
        navBackdrop.addEventListener('click', closeAllMegaMenus);
    }

    // Close mega-menu on outside click
    document.addEventListener('click', (e) => {
        if (activeMegaMenu && !e.target.closest('.mega-menu') && !e.target.closest('.nav-links > li > a')) {
            closeAllMegaMenus();
        }
    });

    // ===== MORE DROPDOWN =====
    const moreBtn = document.getElementById('moreBtn');
    const moreDropdown = document.getElementById('moreDropdown');

    if (moreBtn && moreDropdown) {
        moreBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const globalDropdown = document.getElementById('globalDropdown');
            if (globalDropdown) globalDropdown.classList.remove('open');
            moreDropdown.classList.toggle('open');
        });
    }

    // ===== GLOBAL DROPDOWN =====
    const globalBtn = document.getElementById('globalBtn');
    const globalDropdown = document.getElementById('globalDropdown');

    if (globalBtn && globalDropdown) {
        globalBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (moreDropdown) moreDropdown.classList.remove('open');
            globalDropdown.classList.toggle('open');
        });
    }

    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
        const moreWrapper = moreBtn ? moreBtn.closest('.utility-wrapper') : null;
        const globalWrapper = globalBtn ? globalBtn.closest('.utility-wrapper') : null;
        if (moreDropdown && moreWrapper && !moreWrapper.contains(e.target)) {
            moreDropdown.classList.remove('open');
        }
        if (globalDropdown && globalWrapper && !globalWrapper.contains(e.target)) {
            globalDropdown.classList.remove('open');
        }
    });

    // ===== ESCAPE KEY HANDLER =====
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllMegaMenus();
            if (searchOverlay) searchOverlay.classList.remove('open');
            if (moreDropdown) moreDropdown.classList.remove('open');
            if (globalDropdown) globalDropdown.classList.remove('open');

            const videoModal = document.getElementById('videoModal');
            if (videoModal) videoModal.classList.remove('open');
        }
    });

    // ===== SCROLL REVEAL =====
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // ===== LAZY LOADING IMAGES =====
    document.querySelectorAll('img[data-src]').forEach(img => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '200px' });
        observer.observe(img);
    });

    // ===== STAT COUNTER ANIMATION =====
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                const prefix = el.dataset.prefix || '';
                const suffix = el.dataset.suffix !== undefined ? el.dataset.suffix : '+';
                const duration = 2000;
                const start = performance.now();

                function easeOutQuart(t) {
                    return 1 - Math.pow(1 - t, 4);
                }

                function updateCounter(currentTime) {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const easedProgress = easeOutQuart(progress);
                    let current = Math.floor(easedProgress * target);

                    if (target >= 10000) {
                        el.textContent = prefix + '~' + Math.floor(current / 1000) + 'k' + suffix;
                    } else {
                        el.textContent = prefix + current + suffix;
                    }

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        if (target >= 10000) {
                            el.textContent = prefix + '~' + Math.floor(target / 1000) + 'k' + suffix;
                        } else {
                            el.textContent = prefix + target + suffix;
                        }
                    }
                }

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ===== NEWS CAROUSEL (homepage only) =====
    const newsSlide = document.getElementById('newsSlide');
    const newsDate = document.getElementById('newsDate');
    const newsTitle = document.getElementById('newsTitle');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (newsSlide && newsDate && newsTitle) {
        const newsData = [
            { date: "Feb 14, 2026", title: "AbbVie Reports Full-Year and Fourth-Quarter 2025 Financial Results" },
            { date: "Feb 10, 2026", title: "AbbVie Submits Regulatory Applications for Next-Generation Immunology Therapy" },
            { date: "Feb 5, 2026", title: "AbbVie to Present New Data at Upcoming International Oncology Congress" },
            { date: "Jan 28, 2026", title: "AbbVie Announces Strategic Collaboration to Advance Neuroscience Pipeline" }
        ];

        let currentNewsIndex = 0;

        function animateNewsChange() {
            newsSlide.classList.add('fade-out');
            setTimeout(() => {
                const item = newsData[currentNewsIndex];
                newsDate.textContent = item.date;
                newsTitle.textContent = item.title;
                newsSlide.classList.remove('fade-out');
            }, 300);
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentNewsIndex = currentNewsIndex === 0 ? newsData.length - 1 : currentNewsIndex - 1;
                animateNewsChange();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentNewsIndex = currentNewsIndex === newsData.length - 1 ? 0 : currentNewsIndex + 1;
                animateNewsChange();
            });
        }

        // Auto-advance
        let newsAutoPlay = setInterval(() => {
            currentNewsIndex = currentNewsIndex === newsData.length - 1 ? 0 : currentNewsIndex + 1;
            animateNewsChange();
        }, 6000);

        const leftCol = document.querySelector('.news-col.left-col');
        if (leftCol) {
            leftCol.addEventListener('mouseenter', () => clearInterval(newsAutoPlay));
            leftCol.addEventListener('mouseleave', () => {
                newsAutoPlay = setInterval(() => {
                    currentNewsIndex = currentNewsIndex === newsData.length - 1 ? 0 : currentNewsIndex + 1;
                    animateNewsChange();
                }, 6000);
            });
        }
    }

    // ===== HERO SLIDESHOW (homepage only) =====
    const heroImg = document.querySelector('.hero-bg img');
    const heroVideo = document.querySelector('.hero-bg video');
    const heroTitle = document.querySelector('.hero-content .h1-hero');
    const heroDots = document.querySelectorAll('.hero-dot');
    const heroPause = document.getElementById('heroPause');

    if (heroTitle && heroDots.length > 0 && !heroVideo) {
        const heroSlides = [
            { image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=1920&q=85", title: "Making an impact that<br>lasts for patients." },
            { image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1920&q=85", title: "Pushing the boundaries<br>of science." },
            { image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=1920&q=85", title: "Innovating for a<br>healthier world." }
        ];

        let currentHeroSlide = 0;
        let heroInterval;
        let heroPlaying = true;

        if (heroImg) {
            heroImg.style.transition = 'opacity 0.6s ease';
            heroTitle.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        }

        function changeHeroSlide(index) {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(20px)';

            setTimeout(() => {
                if (heroImg) {
                    heroImg.style.opacity = '0';
                    setTimeout(() => {
                        heroImg.src = heroSlides[index].image;
                        heroTitle.innerHTML = heroSlides[index].title;
                        heroImg.onload = () => {
                            heroImg.style.opacity = '1';
                            heroTitle.style.opacity = '1';
                            heroTitle.style.transform = 'translateY(0)';
                        };
                    }, 400);
                }
            }, 300);

            heroDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        function startHeroSlideshow() {
            heroInterval = setInterval(() => {
                currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
                changeHeroSlide(currentHeroSlide);
            }, 7000);
        }

        startHeroSlideshow();

        if (heroPause) {
            heroPause.addEventListener('click', () => {
                if (heroPlaying) {
                    clearInterval(heroInterval);
                    heroPause.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21"/></svg>';
                } else {
                    startHeroSlideshow();
                    heroPause.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
                }
                heroPlaying = !heroPlaying;
            });
        }

        heroDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.dataset.slide);
                currentHeroSlide = idx;
                changeHeroSlide(idx);
                if (heroPlaying) {
                    clearInterval(heroInterval);
                    startHeroSlideshow();
                }
            });
        });
    }

    // ===== VIDEO HERO (if present) =====
    if (heroVideo && heroPause) {
        let videoPlaying = true;

        heroPause.addEventListener('click', () => {
            if (videoPlaying) {
                heroVideo.pause();
                heroPause.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21"/></svg>';
            } else {
                heroVideo.play();
                heroPause.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
            }
            videoPlaying = !videoPlaying;
        });
    }

    // ===== VIDEO MODAL =====
    const videoModal = document.getElementById('videoModal');
    const videoModalClose = document.getElementById('videoModalClose');
    const videoPlayBtns = document.querySelectorAll('.video-play-btn');

    if (videoModal) {
        videoPlayBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                videoModal.classList.add('open');
            });
        });

        if (videoModalClose) {
            videoModalClose.addEventListener('click', () => {
                videoModal.classList.remove('open');
            });
        }

        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                videoModal.classList.remove('open');
            }
        });
    }

    // ===== COOKIE CONSENT BANNER =====
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieSettings = document.getElementById('cookieSettings');

    if (cookieBanner && !localStorage.getItem('abbvie-cookies-accepted')) {
        setTimeout(() => {
            cookieBanner.classList.add('visible');
        }, 1500);

        if (cookieAccept) {
            cookieAccept.addEventListener('click', () => {
                localStorage.setItem('abbvie-cookies-accepted', 'true');
                cookieBanner.classList.remove('visible');
            });
        }

        if (cookieSettings) {
            cookieSettings.addEventListener('click', () => {
                localStorage.setItem('abbvie-cookies-accepted', 'true');
                cookieBanner.classList.remove('visible');
            });
        }
    }

    // ===== PAGE TRANSITIONS =====
    // Only intercept internal page links (not # anchors, not mega-menu sub-links)
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        // Skip links inside mega-menus and dropdowns for snappier feel
        if (link.closest('.mega-menu') || link.closest('.more-dropdown') || link.closest('.global-dropdown')) return;

        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('http') && !href.startsWith('#') && !href.includes('#')) {
                e.preventDefault();
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.25s ease';
                setTimeout(() => {
                    window.location.href = href;
                }, 250);
            }
        });
    });

    // ===== FAQ ACCORDION (patients page) =====
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isOpen = item.classList.contains('open');

            // Close all
            document.querySelectorAll('.faq-item').forEach(faq => {
                faq.classList.remove('open');
            });

            // Toggle current
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });
});
