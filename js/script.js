/* ==========================================================================
   TRAVELORA - INTERACTIVE JAVASCRIPT FUNCTIONALITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbar();
    initHeroBookingTabs();
    initDestinationsCarousel();
    initWishlist();
    initSearchValidation();
    initDealsModal();
    initNewsletter();
    initSmoothScroll();
    initModalBackdrop();
});

/* --------------------------------------------------------------------------
   1. NAVBAR & MOBILE MENU
   -------------------------------------------------------------------------- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Hamburger Toggle
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu when clicking nav links or buttons
        const closeMenuElements = navMenu.querySelectorAll('a, button');
        closeMenuElements.forEach(elem => {
            elem.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

/* --------------------------------------------------------------------------
   2. HERO SEARCH / BOOKING TABS & PRESETS
   -------------------------------------------------------------------------- */
function initHeroBookingTabs() {
    const tabBtns = document.querySelectorAll('.booking-tabs .tab-btn');
    const searchFrom = document.getElementById('searchFrom');
    const searchTo = document.getElementById('searchTo');

    const tabPresets = {
        flights: { from: 'New York (NYC)', to: 'Paris, France', travelers: '2 Adults, 1 Child' },
        hotels: { from: 'Paris City Center', to: 'Luxury Suite & Spa', travelers: '2 Guests, 1 Room' },
        packages: { from: 'All Inclusive Deal', to: 'Bali Island Gateway', travelers: '2 Adults' },
        activities: { from: 'Dubai Marina', to: 'Desert Safari & Yacht', travelers: '3 Participants' }
    };

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tabKey = btn.dataset.tab;
            if (tabPresets[tabKey] && searchFrom && searchTo) {
                searchFrom.value = tabPresets[tabKey].from;
                searchTo.value = tabPresets[tabKey].to;
                const travelersInput = document.getElementById('travelersInput');
                if (travelersInput) travelersInput.value = tabPresets[tabKey].travelers;
            }
        });
    });
}

/* --------------------------------------------------------------------------
   3. DESTINATIONS CAROUSEL
   -------------------------------------------------------------------------- */
function initDestinationsCarousel() {
    const carousel = document.getElementById('destinationsCarousel');
    const prevBtn = document.getElementById('destPrevBtn');
    const nextBtn = document.getElementById('destNextBtn');

    if (!carousel || !prevBtn || !nextBtn) return;

    const scrollAmount = 260;

    prevBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
}

/* --------------------------------------------------------------------------
   4. WISHLIST / FAVORITES INTERACTION
   -------------------------------------------------------------------------- */
let wishlistCountState = 0;

function initWishlist() {
    const favBtns = document.querySelectorAll('.fav-heart-btn');
    const wishlistBadge = document.getElementById('wishlistCount');

    favBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const icon = btn.querySelector('i');
            
            if (btn.classList.contains('liked')) {
                btn.classList.remove('liked');
                icon.className = 'fa-regular fa-heart';
                wishlistCountState = Math.max(0, wishlistCountState - 1);
                showToast('Removed from Wishlist', 'fa-regular fa-heart');
            } else {
                btn.classList.add('liked');
                icon.className = 'fa-solid fa-heart';
                wishlistCountState += 1;
                showToast('Added to Wishlist!', 'fa-solid fa-heart');
            }

            if (wishlistBadge) {
                wishlistBadge.textContent = wishlistCountState;
                wishlistBadge.style.transform = 'scale(1.3)';
                setTimeout(() => wishlistBadge.style.transform = 'scale(1)', 200);
            }
        });
    });
}

/* --------------------------------------------------------------------------
   5. SEARCH FORM VALIDATION & MODAL RESULTS
   -------------------------------------------------------------------------- */
function initSearchValidation() {
    const searchForm = document.getElementById('searchForm');
    const searchSubmitBtn = document.getElementById('searchSubmitBtn');

    if (!searchForm) return;

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fromVal = document.getElementById('searchFrom').value.trim();
        const toVal = document.getElementById('searchTo').value.trim();
        const checkIn = document.getElementById('checkInDate').value.trim();
        const checkOut = document.getElementById('checkOutDate').value.trim();
        const travelers = document.getElementById('travelersInput').value.trim();

        if (!fromVal || !toVal) {
            showToast('Please enter both origin and destination', 'fa-solid fa-triangle-exclamation');
            return;
        }

        // Show Loading State
        const originalText = searchSubmitBtn.innerHTML;
        searchSubmitBtn.disabled = true;
        searchSubmitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Searching...`;

        setTimeout(() => {
            searchSubmitBtn.disabled = false;
            searchSubmitBtn.innerHTML = originalText;

            // Active tab
            const activeTab = document.querySelector('.booking-tabs .tab-btn.active')?.textContent.trim() || 'Flights';

            // Show Search Results Modal
            openModal(`
                <div style="text-align: center; padding: 10px 0;">
                    <div style="width: 60px; height: 60px; background: #EBF2FE; border-radius: 50%; color: #0B5BEA; font-size: 26px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
                        <i class="fa-solid fa-plane-circle-check"></i>
                    </div>
                    <h3 style="font-size: 22px; color: #071A41; margin-bottom: 8px;">Available ${activeTab} Found!</h3>
                    <p style="font-size: 14px; color: #64748B; margin-bottom: 20px;">
                        Found <strong>14 matching options</strong> for <strong>${fromVal}</strong> → <strong>${toVal}</strong>
                    </p>

                    <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px; text-align: left; margin-bottom: 20px; font-size: 13.5px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span><strong>Dates:</strong> ${checkIn} - ${checkOut}</span>
                            <span style="color: #0B5BEA; font-weight: 600;">Best Price</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span><strong>Travelers:</strong> ${travelers}</span>
                            <span style="font-weight: 700; color: #071A41; font-size: 16px;">$499 <small style="font-size:11px; font-weight:400; color:#64748B;">/ person</small></span>
                        </div>
                        <div style="font-size: 12px; color: #22C55E; display: flex; align-items: center; gap: 6px;">
                            <i class="fa-solid fa-circle-check"></i> Free Cancellation within 24 Hours
                        </div>
                    </div>

                    <button class="btn btn-primary" onclick="closeModal(); showToast('Booking confirmed! Redirecting...', 'fa-solid fa-check');" style="width: 100%; padding: 14px;">
                        Book Selected ${activeTab} <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            `);
        }, 800);
    });
}

/* --------------------------------------------------------------------------
   6. PACKAGE DEALS MODAL & DETAILS
   -------------------------------------------------------------------------- */
function initDealsModal() {
    const detailBtns = document.querySelectorAll('.view-details-btn');
    const grabDealsBtn = document.getElementById('grabDealsBtn');

    detailBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const pkgName = btn.dataset.package;
            const price = btn.dataset.price;

            openModal(`
                <div style="padding: 10px 0;">
                    <span style="background: #EBF2FE; color: #0B5BEA; font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 20px; display: inline-block; margin-bottom: 10px;">
                        Featured Package
                    </span>
                    <h3 style="font-size: 24px; font-weight: 800; color: #071A41; margin-bottom: 8px;">${pkgName}</h3>
                    <p style="font-size: 14px; color: #64748B; margin-bottom: 16px;">
                        Includes 4-Star Hotel Stay, Guided City Tours, Airport Transfers & Breakfast Daily.
                    </p>

                    <div style="display: flex; align-items: baseline; gap: 10px; margin-bottom: 20px;">
                        <span style="font-size: 28px; font-weight: 800; color: #071A41;">$${price}</span>
                        <span style="font-size: 13px; color: #94A3B8; text-decoration: line-through;">$${parseInt(price) + 250}</span>
                        <span style="color: #22C55E; font-size: 13px; font-weight: 600;">Save $250 Today!</span>
                    </div>

                    <ul style="font-size: 13.5px; color: #334155; margin-bottom: 24px; line-height: 2;">
                        <li><i class="fa-solid fa-check" style="color:#22C55E; margin-right:8px;"></i> 5-Star Rated Accommodation</li>
                        <li><i class="fa-solid fa-check" style="color:#22C55E; margin-right:8px;"></i> All Flight Taxes & Fees Included</li>
                        <li><i class="fa-solid fa-check" style="color:#22C55E; margin-right:8px;"></i> 24/7 Personal Travel Assistant</li>
                    </ul>

                    <button class="btn btn-primary" onclick="closeModal(); showToast('Package Reserved Successfully!', 'fa-solid fa-circle-check');" style="width: 100%; padding: 14px;">
                        Proceed to Checkout <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            `);
        });
    });

    if (grabDealsBtn) {
        grabDealsBtn.addEventListener('click', () => {
            openModal(`
                <div style="text-align: center; padding: 10px 0;">
                    <div style="font-size: 36px; color: #0B5BEA; margin-bottom: 12px;"><i class="fa-solid fa-bolt"></i></div>
                    <h3 style="font-size: 22px; font-weight: 800; color: #071A41; margin-bottom: 8px;">Weekly Flash Deal Unlocked!</h3>
                    <p style="font-size: 14px; color: #64748B; margin-bottom: 20px;">Use promo code <strong style="color:#F15A4A;">TRAVEL30</strong> at checkout to get an extra 30% discount on all international tours.</p>
                    <button class="btn btn-primary" onclick="closeModal(); showToast('Promo Code Copied!', 'fa-solid fa-copy');" style="width: 100%;">
                        Copy Code & Book Now
                    </button>
                </div>
            `);
        });
    }
}

/* --------------------------------------------------------------------------
   7. NEWSLETTER SUBSCRIPTION
   -------------------------------------------------------------------------- */
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    const input = document.getElementById('newsletterEmail');

    if (!form || !input) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = input.value.trim();
        if (email) {
            showToast('Thank you for subscribing! Check your email for exclusive deals.', 'fa-solid fa-paper-plane');
            input.value = '';
        }
    });
}

/* --------------------------------------------------------------------------
   8. SMOOTH SCROLLING & ACTIVE NAV LINKS
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
    const sections = document.querySelectorAll('section, footer');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

/* --------------------------------------------------------------------------
   9. MODAL HELPER FUNCTIONS
   -------------------------------------------------------------------------- */
function initModalBackdrop() {
    const backdrop = document.getElementById('modalBackdrop');
    const closeBtn = document.getElementById('modalCloseBtn');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    if (backdrop) {
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closeModal();
        });
    }
}

function openModal(htmlContent) {
    const backdrop = document.getElementById('modalBackdrop');
    const body = document.getElementById('modalBody');
    if (backdrop && body) {
        body.innerHTML = htmlContent;
        backdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const backdrop = document.getElementById('modalBackdrop');
    if (backdrop) {
        backdrop.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* --------------------------------------------------------------------------
   10. TOAST NOTIFICATION HELPER
   -------------------------------------------------------------------------- */
function showToast(message, iconClass = 'fa-solid fa-circle-check') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="${iconClass} toast-icon"></i> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}
