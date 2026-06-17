// Precise Engineering - Interactive JS Script

document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
            
            // Toggle hamburger animation state
            const bars = mobileToggle.querySelectorAll('.bar');
            if (mobileToggle.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('.capsule-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                const bars = mobileToggle.querySelectorAll('.bar');
                bars.forEach(bar => bar.style.transform = 'none');
                bars[1].style.opacity = '1';
            });
        });
    }

    // Clean Air Control System Stage Toggle
    const stageCards = document.querySelectorAll('.cas-stage-card');
    stageCards.forEach(card => {
        card.addEventListener('click', () => {
            stageCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });

    // Product Range Showcase Tab Switcher
    const solTabs = document.querySelectorAll('.sol-tab');
    const solFeatured = document.querySelector('.sol-featured');
    const solFeatImg = document.getElementById('solFeatImg');
    const solFeatTitle = document.getElementById('solFeatTitle');
    const solFeatDesc = document.getElementById('solFeatDesc');
    const solFeatTags = document.getElementById('solFeatTags');

    const switchProduct = (tab) => {
        if (!tab.classList.contains('active')) {
            // Update active states of tabs
            solTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Fade transition for featured box
            if (solFeatured) {
                solFeatured.classList.add('switching');
                setTimeout(() => {
                    // Update content
                    if (solFeatImg) {
                        solFeatImg.src = tab.dataset.image;
                        solFeatImg.alt = tab.dataset.title;
                    }
                    if (solFeatTitle) solFeatTitle.textContent = tab.dataset.title;
                    if (solFeatDesc) solFeatDesc.textContent = tab.dataset.desc;

                    // Update tags
                    if (solFeatTags && tab.dataset.tags) {
                        solFeatTags.innerHTML = '';
                        const tags = tab.dataset.tags.split(',');
                        tags.forEach(tag => {
                            const span = document.createElement('span');
                            span.textContent = tag.trim();
                            solFeatTags.appendChild(span);
                        });
                    }

                    solFeatured.classList.remove('switching');
                }, 200);
            }
        }
    };

    solTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            switchProduct(tab);
        });
        tab.addEventListener('mouseenter', () => {
            switchProduct(tab);
        });
    });

    // Application Universe Connections Hover
    const zoneCards = document.querySelectorAll('.app-zone-card');
    const coreCard = document.querySelector('.app-core-card');

    zoneCards.forEach(card => {
        const zoneId = card.dataset.zone;
        const line = document.getElementById(`line-zone-${zoneId}`);

        const handleHoverIn = () => {
            card.classList.add('active');
            if (line) line.classList.add('active');
            if (coreCard) coreCard.classList.add('glow');
        };

        const handleHoverOut = () => {
            card.classList.remove('active');
            if (line) line.classList.remove('active');
            if (coreCard) coreCard.classList.remove('glow');
        };

        card.addEventListener('mouseenter', handleHoverIn);
        card.addEventListener('mouseleave', handleHoverOut);
        
        // Touch supports for mobile viewports
        card.addEventListener('click', () => {
            const isActive = card.classList.contains('active');
            zoneCards.forEach(c => {
                c.classList.remove('active');
                const cId = c.dataset.zone;
                const cLine = document.getElementById(`line-zone-${cId}`);
                if (cLine) cLine.classList.remove('active');
            });
            if (!isActive) {
                handleHoverIn();
            } else {
                handleHoverOut();
            }
        });
    });

    // Precision Process Step Switcher
    const prSteps = document.querySelectorAll('.pr-step');
    const prDetailPanel = document.querySelector('.pr-detail-panel');
    const prStepTitle = document.getElementById('prStepTitle');
    const prStepDesc = document.getElementById('prStepDesc');

    const switchProcessStep = (step) => {
        if (!step.classList.contains('active')) {
            prSteps.forEach(s => s.classList.remove('active'));
            step.classList.add('active');

            if (prDetailPanel) {
                prDetailPanel.classList.add('switching');
                setTimeout(() => {
                    if (prStepTitle) {
                        prStepTitle.textContent = `Phase 0${step.dataset.step}: ${step.dataset.title}`;
                    }
                    if (prStepDesc) prStepDesc.textContent = step.dataset.desc;
                    prDetailPanel.classList.remove('switching');
                }, 200);
            }
        }
    };

    prSteps.forEach(step => {
        step.addEventListener('click', () => {
            switchProcessStep(step);
        });
        step.addEventListener('mouseenter', () => {
            switchProcessStep(step);
        });
    });

    // Scroll reveal capability cards
    const wcpCards = document.querySelectorAll('.wcp-card');
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px'
    };

    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const index = card.style.getPropertyValue('--card-index') || 1;
                // Add stagger delay based on index
                setTimeout(() => {
                    card.classList.add('revealed');
                }, index * 100);
                observer.unobserve(card);
            }
        });
    }, observerOptions);

    wcpCards.forEach(card => {
        cardObserver.observe(card);
    });

    // Watermark parallax motion
    const wcpWatermark = document.querySelector('.wcp-watermark');
    const whyChooseSec = document.getElementById('why-choose');
    if (wcpWatermark && whyChooseSec) {
        window.addEventListener('scroll', () => {
            const secTop = whyChooseSec.offsetTop;
            const secHeight = whyChooseSec.offsetHeight;
            const scrollPos = window.scrollY;
            const winHeight = window.innerHeight;

            if (scrollPos + winHeight > secTop && scrollPos < secTop + secHeight) {
                const relativeScroll = (scrollPos + winHeight - secTop) / (winHeight + secHeight);
                const travel = (relativeScroll - 0.5) * -80;
                wcpWatermark.style.transform = `translateX(${travel}px)`;
            }
        });
    }

    // Enquiry Card Selectable Chips Toggle
    const enquiryChips = document.querySelectorAll('.enquiry-chip');
    enquiryChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            e.preventDefault();
            chip.classList.toggle('active');
        });
    });

    // Simulated Form Submission visual feedback
    const enquiryForm = document.querySelector('.enquiry-form');
    const submitBtn = document.querySelector('.enquiry-submit-btn');
    if (enquiryForm && submitBtn) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Visual success feedback
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Requirement Sent ✓</span>';
            submitBtn.classList.add('success');
            submitBtn.style.pointerEvents = 'none';

            // Reset after 3 seconds
            setTimeout(() => {
                enquiryForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.classList.remove('success');
                submitBtn.style.pointerEvents = 'auto';
            }, 3000);
        });
    }

    // Custom CTA Watermark Parallax Motion
    const csaWatermark = document.querySelector('.csa-watermark');
    const customCtaSec = document.getElementById('custom-cta');
    if (csaWatermark && customCtaSec) {
        window.addEventListener('scroll', () => {
            const secTop = customCtaSec.offsetTop;
            const secHeight = customCtaSec.offsetHeight;
            const scrollPos = window.scrollY;
            const winHeight = window.innerHeight;

            if (scrollPos + winHeight > secTop && scrollPos < secTop + secHeight) {
                const relativeScroll = (scrollPos + winHeight - secTop) / (winHeight + secHeight);
                const travel = (relativeScroll - 0.5) * -90;
                csaWatermark.style.transform = `translateX(${travel}px)`;
            }
        });
    }

    // Draggable Floating Specs Card (AssistiveTouch iOS Eyeball Feel)
    const draggable = document.querySelector('.cta-floating-box');
    const container = document.querySelector('.cta-panel');

    if (draggable && container) {
        let isDragging = false;
        let startX, startY;
        let initialLeft, initialTop;

        // Prevent browser image dragging interference
        const img = draggable.querySelector('img');
        if (img) {
            img.draggable = false;
        }

        const onStart = (e) => {
            isDragging = true;
            draggable.style.cursor = 'grabbing';
            
            // Temporarily pause polaroid CSS animation so it doesn't fight positioning
            const polaroidCard = draggable.querySelector('.cta-card-polaroid');
            if (polaroidCard) {
                polaroidCard.style.animationPlayState = 'paused';
            }

            // Hide tooltip during drag
            const tooltip = draggable.querySelector('.cta-drag-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '0';
                tooltip.style.visibility = 'hidden';
            }

            const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
            const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

            startX = clientX;
            startY = clientY;

            const rect = draggable.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();

            // Store absolute offset left/top relative to container
            initialLeft = rect.left - containerRect.left;
            initialTop = rect.top - containerRect.top;

            // Remove CSS offset transform positioning once we take manual control
            draggable.style.left = `${initialLeft}px`;
            draggable.style.top = `${initialTop}px`;
            draggable.style.transform = 'translate(0, 0) rotate(-6deg)';
        };

        const onMove = (e) => {
            if (!isDragging) return;

            // Prevent scroll on mobile during drag
            if (e.cancelable) {
                e.preventDefault();
            }

            const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
            const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

            const dx = clientX - startX;
            const dy = clientY - startY;

            let newLeft = initialLeft + dx;
            let newTop = initialTop + dy;

            // Container boundaries
            const containerWidth = container.clientWidth;
            const containerHeight = container.clientHeight;
            const draggableWidth = draggable.offsetWidth;
            const draggableHeight = draggable.offsetHeight;

            // Boundary clamping
            newLeft = Math.max(0, Math.min(newLeft, containerWidth - draggableWidth));
            newTop = Math.max(0, Math.min(newTop, containerHeight - draggableHeight));

            draggable.style.left = `${newLeft}px`;
            draggable.style.top = `${newTop}px`;
        };

        const onEnd = () => {
            if (!isDragging) return;
            isDragging = false;
            draggable.style.cursor = 'grab';

            // Resume floating hover animation loop
            const polaroidCard = draggable.querySelector('.cta-card-polaroid');
            if (polaroidCard) {
                polaroidCard.style.animationPlayState = 'running';
            }

            // Restore tooltip behavior
            const tooltip = draggable.querySelector('.cta-drag-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '';
                tooltip.style.visibility = '';
            }
        };

        draggable.addEventListener('mousedown', onStart);
        draggable.addEventListener('touchstart', onStart, { passive: true });

        window.addEventListener('mousemove', onMove, { passive: false });
        window.addEventListener('touchmove', onMove, { passive: false });

        window.addEventListener('mouseup', onEnd);
        window.addEventListener('touchend', onEnd);

        // Image cycling for specs card (every 4 seconds)
        const ctaImg = draggable.querySelector('.cta-floating-img');
        const ctaLabel = draggable.querySelector('.cta-polaroid-label');
        if (ctaImg && ctaLabel) {
            const ctaItems = [
                { src: 'images/product-hepa.png', label: 'SPEC: H14 HEPA // SYSTEM' },
                { src: 'images/product-hotzone.jpg', label: 'SPEC: HOT ZONE // HEPA' },
                { src: 'images/productimage.png', label: 'SPEC: TYPE U15 // ULPA' }
            ];
            let currentCtaIndex = 0;

            setInterval(() => {
                // Only cycle if we're not currently dragging the card
                if (!isDragging) {
                    // Smooth opacity fade out
                    ctaImg.style.transition = 'opacity 0.3s ease';
                    ctaImg.style.opacity = '0';
                    
                    setTimeout(() => {
                        currentCtaIndex = (currentCtaIndex + 1) % ctaItems.length;
                        ctaImg.src = ctaItems[currentCtaIndex].src;
                        ctaLabel.textContent = ctaItems[currentCtaIndex].label;
                        ctaImg.style.opacity = '1';
                    }, 300);
                }
            }, 4000);
        }
    }

    // Trust Strip Chip Staggered Reveal
    const tsChips = document.querySelectorAll('.ts-chip');
    if (tsChips.length) {
        tsChips.forEach(chip => {
            chip.style.opacity = '0';
            chip.style.transform = 'translateY(20px)';
            chip.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });

        const tsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    tsChips.forEach((chip, i) => {
                        setTimeout(() => {
                            chip.style.opacity = '1';
                            chip.style.transform = 'translateY(0)';
                        }, i * 150);
                    });
                    tsObserver.disconnect();
                }
            });
        }, { threshold: 0.3 });

        const tsSection = document.querySelector('.trust-strip');
        if (tsSection) tsObserver.observe(tsSection);
    }
});

