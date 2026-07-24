/* ============================================
   SHARED COMPONENTS - Nav, Footer, Contact Nudge, Contact Modal
   Edit once, updates all pages.
   ============================================ */

(function () {
    // Detect current page for active nav link - handle clean URLs
    const path = window.location.pathname === '/' ? 'index' : window.location.pathname.replace(/^\/|\.html$/g, '');

    function isActive(page) {
        return path === page ? ' class="active"' : '';
    }

    // Common function to remove .html from hrefs for clean URLs
    function getCleanUrl(url) {
        return url.replace('.html', '');
    }

    // ===== NAVIGATION =====
    const navEl = document.getElementById('siteNav');
    if (navEl) {
        navEl.outerHTML = `
    <nav class="main-nav" id="mainNav">
        <div class="container nav-content">
            <a href="/" class="logo-link" aria-label="CaraOmics Home">
                <img src="logo.png" alt="CaraOmics" style="height: 52px; width: auto;">
            </a>
            <ul class="nav-links">
                <li><a href="who-we-are"${isActive('who-we-are')}>Who We Are</a></li>
                <li><a href="science"${isActive('science')}>Science</a></li>
                <li><a href="join-us"${isActive('join-us')}>Join Us</a></li>
            </ul>
            <div class="nav-utilities">
                <button class="nav-cta-btn open-contact-modal">Discuss Your Project</button>
                <div class="hamburger" id="hamburger"><span></span><span></span><span></span></div>
            </div>
        </div>
    </nav>
    <div class="nav-backdrop" id="navBackdrop"></div>
    <div class="mobile-nav" id="mobileNav">
        <a href="who-we-are">Who We Are</a>
        <a href="science">Science</a>
        <a href="join-us">Join Us</a>
        <button class="open-contact-modal" style="color: var(--blue-brand); font-weight: 600; background:none; border:none; font-size:28px; padding:16px 0; text-align:left; width:100%; font-family:inherit;">Discuss Your Project</button>
    </div>`;
    }

    // ===== FOOTER =====
    const footerEl = document.getElementById('siteFooter');
    if (footerEl) {
        footerEl.outerHTML = `
    <footer class="site-footer">
        <div class="container">
            <div class="footer-top">
                <div class="footer-brand">
                    <a href="/" class="footer-logo" aria-label="CaraOmics Home">
                        <img src="logo.png" alt="CaraOmics" style="height: 48px; width: auto;">
                    </a>
                    <p class="footer-tagline">EU-sovereign infrastructure for Digital Health Twins.</p>
                </div>
                <nav class="footer-nav" aria-label="Footer navigation">
                    <a href="who-we-are">Who We Are</a>
                    <a href="science">Science</a>
                    <a href="join-us">Join Us</a>
                </nav>
                <div class="footer-social">
                    <a href="https://www.linkedin.com/company/caraomics-ai/" target="_blank" rel="noopener" class="social-circle" aria-label="LinkedIn">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 CaraOmics B.V. Amsterdam, The Netherlands.</p>
                <div class="footer-legal-links">
                    <a href="privacy">Privacy</a>
                    <a href="terms">Terms</a>
                    <a href="mailto:info@caraomics.ai">info@caraomics.ai</a>
                </div>
            </div>
        </div>
    </footer>`;
    }

    // ===== CONTACT MODAL =====
    const modalHtml = `
    <div id="contactModal" class="contact-modal">
        <div class="contact-modal-overlay"></div>
        <div class="contact-modal-container">
            <button class="contact-modal-close" aria-label="Close">&times;</button>
            <div class="contact-modal-content">
                <div class="contact-modal-header">
                    <h3 class="modal-title">Start a Conversation</h3>
                    <p class="modal-subtitle">Directly to our leadership team.</p>
                </div>
                <form id="contactFormPopup" class="contact-modal-form">
                    <div class="form-group">
                        <label for="popup-name" class="sr-only">Name</label>
                        <input type="text" id="popup-name" name="name" required placeholder="Name">
                    </div>
                    <div class="form-group">
                        <label for="popup-email" class="sr-only">Email</label>
                        <input type="email" id="popup-email" name="email" required placeholder="Email">
                    </div>
                    <div class="form-group">
                        <label for="popup-message" class="sr-only">Message</label>
                        <textarea id="popup-message" name="message" rows="4" required placeholder="How can we help?"></textarea>
                    </div>
                    <button type="submit" class="contact-submit-btn" id="popup-submit-btn">Send Message</button>
                    <div id="popup-form-status" class="form-status"></div>
                </form>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Modal Logic
    const modal = document.getElementById('contactModal');
    const closeBtn = modal.querySelector('.contact-modal-close');
    const overlay = modal.querySelector('.contact-modal-overlay');

    function openModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.open-contact-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    // Form Submission Logic
    const form = document.getElementById('contactFormPopup');
    const statusDiv = document.getElementById('popup-form-status');
    const submitBtn = document.getElementById('popup-submit-btn');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            statusDiv.style.display = 'block';
            statusDiv.className = 'form-status info';
            statusDiv.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => data[key] = value);

            // Azure API Endpoint
            fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
                .then(async response => {
                    if (!response.ok) {
                        const text = await response.text();
                        throw new Error(text || 'Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    statusDiv.className = 'form-status success';
                    statusDiv.textContent = 'Thank you! Your message has been sent.';
                    form.reset();
                    setTimeout(closeModal, 2000);
                })
                .catch(error => {
                    console.error('Error:', error);
                    statusDiv.className = 'form-status error';
                    statusDiv.textContent = 'Message failed. Please email info@caraomics.ai directly.';
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                });
        });
    }

    // ===== COOKIE BANNER =====
    const cookiePlaceholder = document.getElementById('siteCookies');
    if (cookiePlaceholder) {
        cookiePlaceholder.outerHTML = `
    <div class="cookie-banner" id="cookieBanner">
        <div class="cookie-banner-inner">
            <p class="cookie-banner-text">We use cookies to enhance your experience. <a href="privacy">Learn more</a></p>
            <div class="cookie-banner-actions">
                <button class="cookie-accept" id="cookieAccept">Accept All</button>
                <button class="cookie-settings" id="cookieSettings">Settings</button>
            </div>
        </div>
    </div>`;
    }

    // ===== CONTACT NUDGE =====
    if (!localStorage.getItem('caraomics-nudge-dismissed')) {
        const nudge = document.createElement('div');
        nudge.id = 'contactNudge';
        nudge.innerHTML = `
        <button class="nudge-close" id="nudgeClose" aria-label="Dismiss">&times;</button>
        <p class="nudge-heading">Working on a Digital Health Twin?</p>
        <p class="nudge-body">Tell us about your project. We'll share how our platform can help.</p>
        <button class="open-contact-modal nudge-cta">Get in Touch</button>`;
        document.body.appendChild(nudge);

        // Make visible after delay
        setTimeout(() => {
            const nudgeEl = document.getElementById('contactNudge');
            if (nudgeEl) nudgeEl.classList.add('visible');
        }, 15000);

        // Close logic
        const closeNudgeBtn = document.getElementById('nudgeClose');
        const openModalBtn = nudge.querySelector('.open-contact-modal');

        if (closeNudgeBtn) {
            closeNudgeBtn.addEventListener('click', () => {
                const nudgeEl = document.getElementById('contactNudge');
                if (nudgeEl) nudgeEl.classList.remove('visible');
                localStorage.setItem('caraomics-nudge-dismissed', 'true');
            });
        }

        if (openModalBtn) {
            openModalBtn.addEventListener('click', (e) => {
                e.preventDefault();
                openModal();
            });
        }
    }
})();
