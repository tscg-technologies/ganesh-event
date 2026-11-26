/**
 * Ganesh Events - Interactive Functionality & Form Handling
 * Vanilla JavaScript (No Frameworks)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Year in Footer
    const currentYearEl = document.getElementById('currentYear');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    // 2. Mobile Menu Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
            mobileMenuBtn.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Close menu when clicking any navigation link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                mainNav.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.body.classList.remove('menu-open');
            });
        });
    }

    // 3. Header Scroll Shadow & Active Navigation Highlight
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');

    function handleScrollState() {
        const scrollPosition = window.scrollY;

        // Header shadow
        if (header) {
            if (scrollPosition > 40) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Active link highlight based on scroll position
        const threshold = 180;
        sections.forEach(section => {
            const sectionTop = section.offsetTop - threshold;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Back to top button visibility
        const backToTopBtn = document.getElementById('backToTop');
        if (backToTopBtn) {
            if (scrollPosition > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    }

    window.addEventListener('scroll', handleScrollState, { passive: true });

    // 4. Back to Top Smooth Scroll
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 5. Pre-select Equipment Dropdown when clicking "Enquire Now" or "Get Package Details"
    const equipmentSelect = document.getElementById('equipmentRequired');

    // Service cards enquiry links
    const serviceEnquiryLinks = document.querySelectorAll('.card-link[data-equipment]');
    serviceEnquiryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const equipmentName = link.getAttribute('data-equipment');
            if (equipmentSelect) {
                for (let option of equipmentSelect.options) {
                    if (option.value.toLowerCase().includes(equipmentName.toLowerCase())) {
                        equipmentSelect.value = option.value;
                        break;
                    }
                }
            }
        });
    });

    // Package cards enquiry links
    const packageCtaButtons = document.querySelectorAll('.package-cta[data-package]');
    packageCtaButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const packageName = btn.getAttribute('data-package');
            if (equipmentSelect) {
                for (let option of equipmentSelect.options) {
                    if (option.value === packageName) {
                        equipmentSelect.value = option.value;
                        break;
                    }
                }
            }
        });
    });

    // 6. Set minimum event date to today
    const eventDateInput = document.getElementById('eventDate');
    if (eventDateInput) {
        const today = new Date().toISOString().split('T')[0];
        eventDateInput.min = today;
    }

    // 7. Contact & Enquiry Form Validation & Submission Handling
    const enquiryForm = document.getElementById('enquiryForm');
    const formAlert = document.getElementById('formAlert');
    const submitBtn = document.getElementById('submitBtn');

    if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous error messages
            document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
            if (formAlert) {
                formAlert.className = 'form-alert';
                formAlert.style.display = 'none';
                formAlert.textContent = '';
            }

            // Input values
            const name = document.getElementById('userName').value.trim();
            const phone = document.getElementById('userPhone').value.trim();
            const eventType = document.getElementById('eventType').value;
            const equipment = document.getElementById('equipmentRequired').value;
            const date = document.getElementById('eventDate').value;
            const location = document.getElementById('eventLocation').value.trim();
            const message = document.getElementById('userMessage').value.trim();

            let isValid = true;

            // Name validation
            if (!name || name.length < 2) {
                document.getElementById('nameError').textContent = 'Please enter your full name.';
                isValid = false;
            }

            // Phone validation (accepts 10-digit Indian numbers and common phone formats)
            const phoneRegex = /^[6-9]\d{9}$/;
            const sanitizedPhone = phone.replace(/[\s\-\+\(\)]/g, '').slice(-10);
            if (!sanitizedPhone || sanitizedPhone.length < 10 || !phoneRegex.test(sanitizedPhone)) {
                document.getElementById('phoneError').textContent = 'Please enter a valid 10-digit mobile number.';
                isValid = false;
            }

            // Event Type validation
            if (!eventType) {
                document.getElementById('eventTypeError').textContent = 'Please select an event type.';
                isValid = false;
            }

            // Equipment validation
            if (!equipment) {
                document.getElementById('equipmentError').textContent = 'Please choose required equipment or a combo.';
                isValid = false;
            }

            // Date validation
            if (!date) {
                document.getElementById('dateError').textContent = 'Please select the proposed event date.';
                isValid = false;
            }

            if (!isValid) {
                return;
            }

            // Disable submit button during action
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Enquiry...';
            }

            // Construct WhatsApp redirection message as a seamless fallback
            const encodedMessage = encodeURIComponent(
                `*New Rental Enquiry - Ganesh Events*\n` +
                `• *Name:* ${name}\n` +
                `• *Phone:* ${phone}\n` +
                `• *Event Type:* ${eventType}\n` +
                `• *Equipment:* ${equipment}\n` +
                `• *Date:* ${date}\n` +
                `• *Location:* ${location || 'L.B. Nagar / Hyderabad'}\n` +
                `• *Details:* ${message || 'Standard requirement'}`
            );

            const whatsappUrl = `https://wa.me/919876543210?text=${encodedMessage}`;

            // Provide immediate user feedback
            setTimeout(() => {
                if (formAlert) {
                    formAlert.className = 'form-alert success';
                    formAlert.innerHTML = `<strong>Thank you, ${name}!</strong> Your rental enquiry has been received. Our team will contact you shortly at ${phone}. <br><a href="${whatsappUrl}" target="_blank" style="text-decoration:underline; font-weight:600; display:inline-block; margin-top:0.4rem;">Click here to also forward this enquiry directly to our WhatsApp &rarr;</a>`;
                    formAlert.style.display = 'block';
                }

                // Reset form
                enquiryForm.reset();

                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Enquiry Sent Successfully';
                    setTimeout(() => {
                        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Rental Enquiry';
                    }, 4000);
                }
            }, 600);
        });
    }

    // 8. Smooth Anchor Navigation Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId.startsWith('#')) return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = header ? header.offsetHeight : 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
