/* ==========================================================================
   EFFITECH EQUIPMENTS TRADING L.L.C — Interactive Enhancements
   Zero dependencies, pure vanilla JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    const navToggle = document.querySelector('.nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* --- Logo Splash Preloader --- */
    if (!prefersReducedMotion) {
        const preloader = document.createElement('div');
        preloader.className = 'page-preloader';
        preloader.setAttribute('aria-hidden', 'true');
        preloader.innerHTML = `
            <div class="preloader-emblem">
                <svg class="preloader-ring" viewBox="0 0 120 120">
                    <circle class="ring-emerald" cx="60" cy="60" r="54"></circle>
                    <circle class="ring-brass" cx="60" cy="60" r="54"></circle>
                </svg>
                <img src="images/Logo.png" alt="">
            </div>
            <div class="preloader-wordmark">Effitech Equipments</div>
            <div class="preloader-bar"><div class="preloader-bar-fill"></div></div>
        `;
        document.body.prepend(preloader);

        const dismissPreloader = () => {
            if (preloader.classList.contains('is-done')) return;
            preloader.classList.add('is-done');
            setTimeout(() => preloader.remove(), 600);
        };

        setTimeout(dismissPreloader, 900);
    }

    /* --- Scroll Progress Bar & Orbital Back-to-Top --- */
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.prepend(progressBar);

    let backToTopBtn = null;
    if (!prefersReducedMotion) {
        backToTopBtn = document.createElement('button');
        backToTopBtn.type = 'button';
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.setAttribute('aria-label', 'Back to top');
        backToTopBtn.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="ring-bg" cx="24" cy="24" r="22"></circle><circle class="ring-progress" cx="24" cy="24" r="22"></circle></svg><i class="fas fa-arrow-up"></i>';
        document.body.appendChild(backToTopBtn);
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    let progressTicking = false;
    const updateScrollMetrics = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        document.documentElement.style.setProperty('--scroll-progress', ratio.toFixed(4));
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('is-visible', window.scrollY > 320);
        }
        progressTicking = false;
    };
    updateScrollMetrics();
    window.addEventListener('scroll', () => {
        if (!progressTicking) {
            requestAnimationFrame(updateScrollMetrics);
            progressTicking = true;
        }
    }, { passive: true });

    /* --- Header Scroll State --- */
    const updateHeader = () => {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 36);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    /* --- Mobile Drawer Toggle --- */
    if (navToggle && mobileNav) {
        const icon = navToggle.querySelector('i');
        const toggleMenu = (force) => {
            const open = typeof force === 'boolean' ? force : !mobileNav.classList.contains('open');
            mobileNav.classList.toggle('open', open);
            navToggle.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
            if (icon) {
                icon.className = open ? 'fas fa-times' : 'fas fa-bars';
            }
        };

        navToggle.addEventListener('click', () => toggleMenu());
        mobileNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => toggleMenu(false));
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 960) toggleMenu(false);
        });
    }

    /* --- Auto-Stagger Grid Reveals --- */
    document.querySelectorAll(
        '.bento-grid, .sectors-preview-grid, .product-gallery-grid, .industries-detail-grid, .capabilities-grid, .standards-grid, .process-grid, .contact-cards-grid'
    ).forEach((grid) => {
        grid.querySelectorAll('.reveal').forEach((item, idx) => {
            if (!item.style.transitionDelay) {
                item.style.transitionDelay = `${Math.min(idx % 4, 3) * 0.08}s`;
            }
        });
    });

    /* --- Scroll Reveal Animations --- */
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

            revealEls.forEach((el) => io.observe(el));
        } else {
            revealEls.forEach((el) => el.classList.add('is-visible'));
        }
    }

    /* --- Animated Spec Counters --- */
    if (!prefersReducedMotion) {
        const animateCounter = (el) => {
            const firstNode = el.firstChild;
            if (!firstNode || firstNode.nodeType !== Node.TEXT_NODE) return;
            const raw = firstNode.textContent.trim();
            const match = raw.match(/^(\d+)$/);
            if (!match) return;

            const target = parseInt(match[1], 10);
            const padLength = match[1].length;
            const duration = 900;
            const start = performance.now();

            const step = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(eased * target);
                firstNode.textContent = String(current).padStart(padLength, '0');
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    firstNode.textContent = match[1];
                }
            };
            requestAnimationFrame(step);
        };

        const counterEls = document.querySelectorAll('.spec-value, .hero-card-count');
        if (counterEls.length && 'IntersectionObserver' in window) {
            const counterIO = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            counterEls.forEach((el) => counterIO.observe(el));
        }
    }

    /* --- Subtle 3D Tilt & Cursor Spotlight on Cards --- */
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!prefersReducedMotion && canHover) {
        document.querySelectorAll('.bento-card, .sector-tile, .cap-card, .product-tile, .industry-card, .contact-card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
                card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
                const rx = (0.5 - py) * 4.5;
                const ry = (px - 0.5) * 4.5;
                card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
                card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
            });

            card.addEventListener('pointerleave', () => {
                card.style.setProperty('--rx', '0deg');
                card.style.setProperty('--ry', '0deg');
            });
        });

        /* --- Magnetic CTA Buttons --- */
        document.querySelectorAll('.btn-primary, .btn-brass').forEach((btn) => {
            btn.addEventListener('pointermove', (e) => {
                const rect = btn.getBoundingClientRect();
                const bx = (e.clientX - rect.left - rect.width / 2) * 0.16;
                const by = (e.clientY - rect.top - rect.height / 2) * 0.22;
                btn.style.setProperty('--bx', `${bx.toFixed(1)}px`);
                btn.style.setProperty('--by', `${by.toFixed(1)}px`);
            });
            btn.addEventListener('pointerleave', () => {
                btn.style.setProperty('--bx', '0px');
                btn.style.setProperty('--by', '0px');
            });
        });

        /* --- Hero Refinery Cursor Parallax --- */
        const heroEl = document.querySelector('.hero');
        const refineryEl = document.querySelector('.hero-refinery');
        if (heroEl && refineryEl) {
            heroEl.addEventListener('pointermove', (e) => {
                const rect = heroEl.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                refineryEl.style.setProperty('--px', `${(-nx * 18).toFixed(1)}px`);
                refineryEl.style.setProperty('--py', `${(-ny * 10).toFixed(1)}px`);
            });
            heroEl.addEventListener('pointerleave', () => {
                refineryEl.style.setProperty('--px', '0px');
                refineryEl.style.setProperty('--py', '0px');
            });
        }
    }

    /* --- Interactive Hero Engineering Particle Network --- */
    const particleCanvas = document.querySelector('.hero-particles');
    if (particleCanvas && !prefersReducedMotion) {
        const ctx = particleCanvas.getContext('2d');
        const heroSection = particleCanvas.closest('.hero');
        let width = 0;
        let height = 0;
        let animId = null;
        let isVisible = true;
        const mouse = { x: -9999, y: -9999 };
        const particles = [];
        const PARTICLE_COUNT = 34;

        const resizeCanvas = () => {
            if (!heroSection) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = heroSection.clientWidth;
            height = heroSection.clientHeight;
            particleCanvas.width = width * dpr;
            particleCanvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const initParticles = () => {
            particles.length = 0;
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                    x: Math.random() * (width || 1200),
                    y: Math.random() * (height || 700),
                    vx: (Math.random() - 0.5) * 0.42,
                    vy: (Math.random() - 0.5) * 0.36 - 0.08,
                    r: Math.random() * 2.2 + 1.2,
                    isBrass: i % 4 === 0
                });
            }
        };

        const drawParticles = () => {
            if (!isVisible) {
                animId = null;
                return;
            }
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                const dxM = mouse.x - p.x;
                const dyM = mouse.y - p.y;
                const distM = Math.hypot(dxM, dyM);
                if (distM < 150 && distM > 1) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(31, 138, 53, ${(1 - distM / 150) * 0.22})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dist = Math.hypot(p.x - q.x, p.y - q.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(21, 105, 38, ${(1 - dist / 130) * 0.12})`;
                        ctx.lineWidth = 0.9;
                        ctx.stroke();
                    }
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.isBrass ? 'rgba(158, 123, 36, 0.45)' : 'rgba(31, 138, 53, 0.42)';
                ctx.fill();
            }

            animId = requestAnimationFrame(drawParticles);
        };

        resizeCanvas();
        initParticles();
        drawParticles();

        window.addEventListener('resize', resizeCanvas, { passive: true });
        if (heroSection && canHover) {
            heroSection.addEventListener('pointermove', (e) => {
                const rect = heroSection.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
            });
            heroSection.addEventListener('pointerleave', () => {
                mouse.x = -9999;
                mouse.y = -9999;
            });
        }

        if ('IntersectionObserver' in window && heroSection) {
            new IntersectionObserver((entries) => {
                isVisible = entries[0].isIntersecting;
                if (isVisible && !animId) drawParticles();
            }, { threshold: 0.05 }).observe(heroSection);
        }
    }

    /* --- What We Serve: Scroll-Driven Scrollytelling --- */
    const serveSection = document.getElementById('what-we-serve');
    const serveSteps = document.querySelectorAll('.serve-step');
    const serveSlides = document.querySelectorAll('.serve-slide');
    const serveDots = document.querySelectorAll('.serve-rail-dot');
    const serveRail = document.querySelector('.serve-rail');

    if (serveSteps.length && serveSlides.length) {
        const activateServeStep = (index) => {
            const idx = Math.max(0, Math.min(serveSteps.length - 1, Number(index)));
            serveSteps.forEach((step, i) => step.classList.toggle('is-active', i === idx));
            serveSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === idx));
            serveDots.forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
            if (serveSection) {
                serveSection.setAttribute('data-serve-active', String(idx));
            }
            if (serveRail) {
                const progress = serveSteps.length > 1 ? idx / (serveSteps.length - 1) : 1;
                serveRail.style.setProperty('--serve-progress', progress.toFixed(3));
            }
        };

        activateServeStep(0);

        if ('IntersectionObserver' in window) {
            const serveIO = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const idx = entry.target.getAttribute('data-serve-step');
                        activateServeStep(idx);
                    }
                });
            }, {
                rootMargin: '-32% 0px -38% 0px',
                threshold: 0.1
            });

            serveSteps.forEach((step) => serveIO.observe(step));
        }

        serveDots.forEach((dot) => {
            dot.addEventListener('click', () => {
                const idx = dot.getAttribute('data-serve-target');
                const targetStep = document.querySelector(`.serve-step[data-serve-step="${idx}"]`);
                activateServeStep(idx);
                if (targetStep) {
                    const top = targetStep.getBoundingClientRect().top + window.scrollY - 120;
                    window.scrollTo({
                        top,
                        behavior: prefersReducedMotion ? 'auto' : 'smooth'
                    });
                }
            });
        });

        serveSteps.forEach((step) => {
            step.addEventListener('click', (e) => {
                if (e.target.closest('a')) return;
                activateServeStep(step.getAttribute('data-serve-step'));
            });
        });
    }

    /* --- Hero Supply Division -> Refinery Unit Hover Sync --- */
    const heroRefinery = document.querySelector('.hero-refinery');
    if (heroRefinery && canHover && !prefersReducedMotion) {
        document.querySelectorAll('[data-refinery-target]').forEach((link) => {
            const targetUnit = link.getAttribute('data-refinery-target');
            link.addEventListener('pointerenter', () => {
                heroRefinery.setAttribute('data-active-unit', targetUnit);
            });
            link.addEventListener('pointerleave', () => {
                heroRefinery.removeAttribute('data-active-unit');
            });
        });
    }

    /* --- Ambient Desktop Cursor Aura --- */
    if (canHover && !prefersReducedMotion) {
        const aura = document.createElement('div');
        aura.className = 'cursor-aura';
        aura.setAttribute('aria-hidden', 'true');
        document.body.appendChild(aura);
        window.addEventListener('pointermove', (e) => {
            aura.style.setProperty('--cx', `${e.clientX}px`);
            aura.style.setProperty('--cy', `${e.clientY}px`);
        }, { passive: true });
    }

    /* --- Kinetic Engineering Text Decode on Eyebrows --- */
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//';
        const decodeText = (el) => {
            const original = el.textContent;
            if (!original || original.length > 40) return;
            let frame = 0;
            const totalFrames = 14;
            const interval = setInterval(() => {
                frame++;
                const revealRatio = frame / totalFrames;
                el.textContent = original
                    .split('')
                    .map((ch, i) => {
                        if (ch === ' ' || i / original.length < revealRatio) return ch;
                        return glyphs[Math.floor(Math.random() * glyphs.length)];
                    })
                    .join('');
                if (frame >= totalFrames) {
                    clearInterval(interval);
                    el.textContent = original;
                }
            }, 24);
        };

        const decodeIO = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    decodeText(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.eyebrow, .bento-num').forEach((el) => decodeIO.observe(el));
    }

    /* --- Toast Helper --- */
    const showToast = (message) => {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = '<i class="fas fa-check-circle"></i><span></span>';
            document.body.appendChild(toast);
        }
        toast.querySelector('span').textContent = message;
        toast.classList.add('show');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
    };

    /* --- Copy-to-Clipboard Buttons --- */
    document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy');
            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copied: ${value}`);
            } catch {
                const temp = document.createElement('textarea');
                temp.value = value;
                temp.style.position = 'fixed';
                temp.style.opacity = '0';
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                temp.remove();
                showToast(`Copied: ${value}`);
            }
        });
    });

    /* --- Products Filter Bar + Live Search --- */
    const filterPills = document.querySelectorAll('.filter-pill');
    const productGroups = document.querySelectorAll('.product-group');
    const productSearchInput = document.getElementById('product-search');
    const productSearchCount = document.getElementById('product-search-count');

    if (filterPills.length && productGroups.length) {
        let activeCategory = 'all';

        const applyProductFilters = () => {
            const query = (productSearchInput?.value || '').trim().toLowerCase();
            let visibleCount = 0;

            productGroups.forEach((group) => {
                const cat = group.getAttribute('data-category');
                const catMatch = activeCategory === 'all' || cat === activeCategory;
                let groupVisibleTiles = 0;

                group.querySelectorAll('.product-tile, .featured-card').forEach((tile) => {
                    const text = tile.textContent.toLowerCase();
                    const matchesSearch = !query || text.includes(query);
                    const showTile = catMatch && matchesSearch;
                    tile.classList.toggle('is-search-hidden', !showTile);
                    if (showTile) {
                        groupVisibleTiles++;
                        visibleCount++;
                    }
                });

                const showGroup = catMatch && groupVisibleTiles > 0;
                group.classList.toggle('is-hidden', !showGroup);
                if (showGroup && !prefersReducedMotion) {
                    group.classList.remove('is-filtering');
                    void group.offsetWidth;
                    group.classList.add('is-filtering');
                    group.querySelectorAll('.reveal').forEach((r) => r.classList.add('is-visible'));
                }
            });

            if (productSearchCount) {
                productSearchCount.textContent = `${visibleCount} shown`;
            }
        };

        filterPills.forEach((pill) => {
            pill.addEventListener('click', () => {
                activeCategory = pill.getAttribute('data-filter') || 'all';
                filterPills.forEach((p) => p.classList.remove('active'));
                pill.classList.add('active');
                applyProductFilters();
            });
        });

        if (productSearchInput) {
            productSearchInput.addEventListener('input', applyProductFilters);
        }
    }

    /* --- Product Image Fallback + Lightbox --- */
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = lightbox?.querySelector('img');
    const lightboxTitle = lightbox?.querySelector('.lightbox-title');
    const lightboxClose = lightbox?.querySelector('.lightbox-close');

    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    };

    if (lightbox) {
        lightboxClose?.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLightbox();
        });
    }

    document.querySelectorAll('.product-media').forEach((media) => {
        const img = media.querySelector('img');
        if (!img) return;

        const markFallback = () => media.classList.add('is-fallback');
        img.addEventListener('error', markFallback);
        if (img.complete && img.naturalWidth === 0) {
            markFallback();
        }

        media.addEventListener('click', () => {
            if (media.classList.contains('is-fallback') || !lightbox || !lightboxImg) return;
            lightboxImg.src = img.currentSrc || img.src;
            lightboxImg.alt = img.alt;
            if (lightboxTitle) {
                lightboxTitle.textContent = media.getAttribute('data-title') || img.alt || 'Product Preview';
            }
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    /* --- Contact Page Mailto Inquiry Composer --- */
    const inquiryForm = document.getElementById('inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('inq-name')?.value.trim() || '';
            const company = document.getElementById('inq-company')?.value.trim() || '';
            const sector = document.getElementById('inq-sector')?.value || 'General Inquiry';
            const message = document.getElementById('inq-message')?.value.trim() || '';

            const subject = encodeURIComponent(`[${sector}] Inquiry from ${company || name}`);
            const body = encodeURIComponent(
                `Name: ${name}\nCompany: ${company || 'N/A'}\nSector / Category: ${sector}\n\nProject Details:\n${message}\n`
            );
            window.location.href = `mailto:SALES@EFFITECHEQUIPMENTS.COM?subject=${subject}&body=${body}`;
            showToast('Opening your email client...');
        });
    }
});

