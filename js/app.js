/**
 * Flora — AI Plant Pathology Platform
 * Pure Vanilla JavaScript Application Controller
 */

class FloraApp {
    constructor() {
        this.currentView = 'landing';
        this.selectedFile = null;
        this.activePreset = null;
        this.currentPreviewUrl = null;
        this.lastDiagnosis = null;
        
        this.init();
    }

    init() {
        this.initTheme();
        this.initNavigation();
        this.initClipboardPaste();
        this.initScanInputs();
        this.initShareActions();
        this.initPresets();
        this.initScrollEffects();
        this.initPipelineCards();
        this.initCustomCursor();
        this.initInteractiveBackground();
    }

    /* ==========================================================================
       1. THEME CONTROLLER (Dark / White Switch)
       ========================================================================== */
    initTheme() {
        const savedTheme = localStorage.getItem('flora_theme');
        // Default to dark
        if (savedTheme === 'light') {
            this.setTheme('light');
        } else {
            this.setTheme('dark');
        }

        const btn = document.getElementById('theme-toggle-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                const isDark = document.documentElement.classList.contains('dark');
                this.setTheme(isDark ? 'light' : 'dark');
            });
        }
    }

    setTheme(theme) {
        const root = document.documentElement;
        const sun = document.getElementById('theme-icon-sun');
        const moon = document.getElementById('theme-icon-moon');

        if (theme === 'dark') {
            root.classList.add('dark');
            localStorage.setItem('flora_theme', 'dark');
            if (sun) sun.classList.remove('hidden');
            if (moon) moon.classList.add('hidden');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('flora_theme', 'light');
            if (sun) sun.classList.add('hidden');
            if (moon) moon.classList.remove('hidden');
        }
    }

    /* ==========================================================================
       2. NAVIGATION ROUTING
       ========================================================================== */
    initNavigation() {
        document.querySelectorAll('[data-nav]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const target = el.getAttribute('data-nav');
                if (target === 'about') {
                    this.navigateTo('landing');
                    setTimeout(() => {
                        const aboutSec = document.getElementById('about-project-section');
                        if (aboutSec) aboutSec.scrollIntoView({ behavior: 'smooth' });
                    }, 50);
                } else {
                    this.navigateTo(target);
                }
            });
        });

        const readMoreBtn = document.getElementById('btn-read-more');
        if (readMoreBtn) {
            readMoreBtn.addEventListener('click', () => {
                const aboutSec = document.getElementById('about-project-section');
                if (aboutSec) aboutSec.scrollIntoView({ behavior: 'smooth' });
            });
        }
    }

    navigateTo(viewId) {
        const validViews = ['landing', 'scan', 'output'];
        if (!validViews.includes(viewId)) return;

        window.scrollTo({ top: 0, behavior: 'smooth' });

        document.querySelectorAll('.view-panel').forEach(panel => {
            panel.classList.add('hidden');
        });

        const target = document.getElementById(`view-${viewId}`);
        if (target) {
            target.classList.remove('hidden');
        }

        if (viewId === 'scan' && this.currentView === 'output') {
            this.clearScanImage();
        }

        this.currentView = viewId;

        // Update nav buttons styling
        document.querySelectorAll('.nav-btn').forEach(btn => {
            const navTarget = btn.getAttribute('data-nav');
            if (navTarget === viewId) {
                btn.className = 'nav-btn is-active';
            } else {
                btn.className = 'nav-btn';
            }
        });
    }

    /* ==========================================================================
       3. CLIPBOARD PASTE LISTENER (Ctrl+V)
       ========================================================================== */
    initClipboardPaste() {
        window.addEventListener('paste', async (e) => {
            const clipboard = e.clipboardData || (e.originalEvent && e.originalEvent.clipboardData);
            if (!clipboard) return;

            let imageBlob = null;
            if (clipboard.items) {
                for (let i = 0; i < clipboard.items.length; i++) {
                    if (clipboard.items[i].type && clipboard.items[i].type.indexOf('image') !== -1) {
                        imageBlob = clipboard.items[i].getAsFile();
                        if (imageBlob) break;
                    }
                }
            }
            if (!imageBlob && clipboard.files && clipboard.files.length > 0) {
                for (let i = 0; i < clipboard.files.length; i++) {
                    if (clipboard.files[i].type && clipboard.files[i].type.startsWith('image/')) {
                        imageBlob = clipboard.files[i];
                        break;
                    }
                }
            }

            if (imageBlob) {
                e.preventDefault();
                const ext = (imageBlob.type && imageBlob.type.split('/')[1]) || 'png';
                const file = new File([imageBlob], `pasted-specimen-${Date.now()}.${ext}`, { type: imageBlob.type || 'image/png' });
                
                this.navigateTo('scan');
                await this.loadFoliageFile(file);
                this.showToast('Pasted image loaded from clipboard!', 'success');
            }
        });
    }

    /* ==========================================================================
       4. SCAN INPUTS (Drop, Open Image, Execute Scan)
       ========================================================================== */
    initScanInputs() {
        const fileInput = document.getElementById('scan-file-input');
        const dropzone = document.getElementById('scan-dropzone');
        const browseBtn = document.getElementById('btn-browse-file');
        const scanBtn = document.getElementById('btn-execute-scan');
        const removeBtn = document.getElementById('btn-remove-image');

        // Remove selected image
        if (removeBtn) {
            removeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.clearScanImage();
                this.showToast('Image removed.', 'info');
            });
        }

        // File browser trigger
        if (browseBtn && fileInput) {
            browseBtn.addEventListener('click', () => fileInput.click());
        }

        if (fileInput) {
            fileInput.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (file) await this.loadFoliageFile(file);
            });
        }

        // Drag & Drop
        if (dropzone) {
            ['dragenter', 'dragover'].forEach(event => {
                dropzone.addEventListener(event, (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    dropzone.classList.add('is-drag');
                });
            });

            ['dragleave', 'drop'].forEach(event => {
                dropzone.addEventListener(event, (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    dropzone.classList.remove('is-drag');
                });
            });

            dropzone.addEventListener('drop', async (e) => {
                const file = e.dataTransfer.files[0];
                if (file && file.type.startsWith('image/')) {
                    await this.loadFoliageFile(file);
                } else {
                    this.showToast('Please provide an image file (JPG, PNG, WEBP)', 'error');
                }
            });
        }

        // Execute Scan Button
        if (scanBtn) {
            scanBtn.addEventListener('click', () => this.executeScanPipeline());
        }
    }

    async loadFoliageFile(file) {
        const { previewUrl } = await window.plantScanner.setFile(file);
        this.selectedFile = file;
        this.activePreset = null;
        this.currentPreviewUrl = previewUrl;

        this.updateScanViewPreview(previewUrl);
        this.showToast(`Loaded: ${file.name}`, 'info');
    }

    updateScanViewPreview(previewUrl) {
        const emptyState = document.getElementById('dropzone-empty');
        const previewWrap = document.getElementById('dropzone-preview-wrap');
        const previewImg = document.getElementById('dropzone-preview-img');
        const scanBtn = document.getElementById('btn-execute-scan');
        const scanText = document.getElementById('btn-execute-scan-text');

        if (emptyState) emptyState.classList.add('hidden');
        if (previewWrap) previewWrap.classList.remove('hidden');
        if (previewImg) previewImg.src = previewUrl;

        if (scanBtn) {
            scanBtn.disabled = false;
            scanBtn.classList.remove('opacity-40', 'cursor-not-allowed');
            scanBtn.classList.add('shadow-emerald-500/20', 'hover:-translate-y-0.5');
        }
        if (scanText) scanText.textContent = 'Scan Leaf Specimen Now';
    }

    clearScanImage() {
        this.selectedFile = null;
        this.activePreset = null;
        this.currentPreviewUrl = null;

        if (window.plantScanner) {
            window.plantScanner.selectedFile = null;
            window.plantScanner.activePreset = null;
        }

        const fileInput = document.getElementById('scan-file-input');
        const emptyState = document.getElementById('dropzone-empty');
        const previewWrap = document.getElementById('dropzone-preview-wrap');
        const previewImg = document.getElementById('dropzone-preview-img');
        const scanBtn = document.getElementById('btn-execute-scan');
        const scanText = document.getElementById('btn-execute-scan-text');

        if (fileInput) fileInput.value = '';
        if (previewImg) previewImg.src = '';
        if (previewWrap) previewWrap.classList.add('hidden');
        if (emptyState) emptyState.classList.remove('hidden');

        if (scanBtn) {
            scanBtn.disabled = true;
            scanBtn.classList.add('opacity-40', 'cursor-not-allowed');
            scanBtn.classList.remove('shadow-emerald-500/20', 'hover:-translate-y-0.5');
        }
        if (scanText) scanText.textContent = 'Add an image to scan';
    }

    initPresets() {
        document.querySelectorAll('.btn-sample-preset').forEach(btn => {
            btn.addEventListener('click', async () => {
                const presetId = btn.getAttribute('data-preset');
                const preset = SAMPLE_LEAF_PRESETS.find(p => p.id === presetId);
                if (!preset) return;

                const { file, previewUrl } = await window.plantScanner.setPreset(preset);
                this.selectedFile = file;
                this.activePreset = preset;
                this.currentPreviewUrl = previewUrl;

                this.updateScanViewPreview(previewUrl);
                this.showToast(`Loaded sample: ${preset.title}`, 'info');
            });
        });
    }

    /* ==========================================================================
       4.5 SCROLL REVEAL & HEADER ELEVATION
       ========================================================================== */
    initScrollEffects() {
        const header = document.getElementById('site-header');
        if (header) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 20) {
                    header.classList.add('is-scrolled');
                } else {
                    header.classList.remove('is-scrolled');
                }
            }, { passive: true });
        }

        // Interactive Glass Card Spotlight
        window.addEventListener('mousemove', (e) => {
            const cards = document.querySelectorAll('.card, .feat');
            for (let i = 0; i < cards.length; i++) {
                const rect = cards[i].getBoundingClientRect();
                if (
                    e.clientX >= rect.left - 50 &&
                    e.clientX <= rect.right + 50 &&
                    e.clientY >= rect.top - 50 &&
                    e.clientY <= rect.bottom + 50
                ) {
                    cards[i].style.setProperty('--card-mouse-x', `${e.clientX - rect.left}px`);
                    cards[i].style.setProperty('--card-mouse-y', `${e.clientY - rect.top}px`);
                }
            }
        }, { passive: true });

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        const counters = entry.target.querySelectorAll ? entry.target.querySelectorAll('b[data-target]') : [];
                        counters.forEach(c => this.animateCounter(c));
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            });

            document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        } else {
            document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
        }
    }

    initPipelineCards() {
        const track = document.getElementById('pipe-scroll-track');
        const deck = document.getElementById('pipe-deck');
        const steps = Array.from(document.querySelectorAll('#pipe-deck .pipe-step[data-step]'));
        if (!deck || !steps.length) return;

        let activeIdx = 0;

        const activateCard = (index) => {
            activeIdx = ((index % steps.length) + steps.length) % steps.length;
            steps.forEach((c, i) => {
                const isActive = i === activeIdx;
                c.classList.toggle('is-active', isActive);
                c.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
        };

        activateCard(0);

        steps.forEach((card, idx) => {
            card.addEventListener('click', () => {
                activateCard(idx);
            });
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activateCard(idx);
                }
            });
        });

        // Lock section in view with sticky track and step through each card 0 -> 3 while scrolling
        const updateFromScroll = () => {
            if (this.currentView !== 'landing' || window.innerWidth <= 960 || !track) return;
            const rect = track.getBoundingClientRect();
            const scrollable = track.offsetHeight - window.innerHeight;
            if (scrollable <= 0) return;
            const scrolled = Math.min(scrollable, Math.max(0, -rect.top + 82));
            const progress = Math.min(0.999, Math.max(0, scrolled / scrollable));
            const targetIdx = Math.floor(progress * steps.length);
            if (targetIdx !== activeIdx) activateCard(targetIdx);
        };

        window.addEventListener('scroll', updateFromScroll, { passive: true });
    }

    animateCounter(el) {
        if (el._hasAnimated) return;
        el._hasAnimated = true;
        const target = parseFloat(el.getAttribute('data-target'));
        if (isNaN(target)) return;
        const isDecimal = String(target).includes('.');
        const duration = 1200;
        const startTime = performance.now();

        const update = (now) => {
            const progress = Math.min(1, (now - startTime) / duration);
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = (target * ease);
            el.textContent = isDecimal ? current.toFixed(1) + '%' : Math.round(current);
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = isDecimal ? target.toFixed(1) + '%' : target;
            }
        };
        requestAnimationFrame(update);
    }

    /* ==========================================================================
       4.8 CUSTOM BOTANICAL PRECISION CURSOR
       ========================================================================== */
    initCustomCursor() {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        const dot = document.getElementById('cursor-dot');
        const ring = document.getElementById('cursor-ring');
        if (!dot || !ring) return;

        let mouseX = -100;
        let mouseY = -100;
        let ringX = -100;
        let ringY = -100;
        let isVisible = false;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!isVisible) {
                isVisible = true;
                dot.classList.remove('cursor-hidden');
                ring.classList.remove('cursor-hidden');
            }
            dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            isVisible = false;
            dot.classList.add('cursor-hidden');
            ring.classList.add('cursor-hidden');
        });

        document.addEventListener('mouseenter', () => {
            isVisible = true;
            dot.classList.remove('cursor-hidden');
            ring.classList.remove('cursor-hidden');
        });

        window.addEventListener('mousedown', () => {
            ring.classList.add('cursor-active');
        });

        window.addEventListener('mouseup', () => {
            ring.classList.remove('cursor-active');
        });

        // Hover detection on interactive elements
        const interactiveSelector = 'button, a, input, [data-nav], .btn, .card, .feat, .leaf, .btn-sample-preset, .beam-handle';
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(interactiveSelector)) {
                ring.classList.add('cursor-hover');
            }
        });

        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(interactiveSelector)) {
                ring.classList.remove('cursor-hover');
            }
        });

        // Smooth 60fps lerp loop for outer ring
        const loop = () => {
            ringX += (mouseX - ringX) * 0.22;
            ringY += (mouseY - ringY) * 0.22;
            ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }

    /* ==========================================================================
       4.9 INTERACTIVE MOUSE BACKGROUND GLOW & PARTICLES
       ========================================================================== */
    initInteractiveBackground() {
        const canvas = document.getElementById('bg-particles');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        const mouse = {
            targetX: width * 0.65,
            targetY: height * 0.35,
            x: width * 0.65,
            y: height * 0.35,
            active: false
        };

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener('resize', resize, { passive: true });

        window.addEventListener('mousemove', (e) => {
            mouse.targetX = e.clientX;
            mouse.targetY = e.clientY;
            mouse.active = true;
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            mouse.active = false;
        });

        const count = Math.min(140, Math.max(70, Math.floor((width * height) / 11000)));
        const particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35 - 0.1,
            r: 1.2 + Math.random() * 2.4,
            alpha: 0.28 + Math.random() * 0.5,
            cyan: Math.random() > 0.72
        }));

        const render = () => {
            const isDark = document.documentElement.classList.contains('dark');
            ctx.clearRect(0, 0, width, height);

            // Smoothly follow pointer (or drift gently when idle)
            if (!mouse.active) {
                const t = performance.now() * 0.00025;
                mouse.targetX = width * (0.5 + 0.22 * Math.cos(t));
                mouse.targetY = height * (0.4 + 0.18 * Math.sin(t * 1.3));
            }
            mouse.x += (mouse.targetX - mouse.x) * 0.07;
            mouse.y += (mouse.targetY - mouse.y) * 0.07;

            // Mouse-reactive ambient radial color glow
            const glowRadius = Math.max(width, height) * 0.42;
            const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRadius);
            if (isDark) {
                grad.addColorStop(0, 'rgba(61, 220, 151, 0.16)');
                grad.addColorStop(0.45, 'rgba(90, 209, 230, 0.06)');
                grad.addColorStop(1, 'rgba(5, 7, 6, 0)');
            } else {
                grad.addColorStop(0, 'rgba(15, 157, 99, 0.13)');
                grad.addColorStop(0.45, 'rgba(2, 132, 199, 0.05)');
                grad.addColorStop(1, 'rgba(244, 247, 244, 0)');
            }
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Update & draw floating particles
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                if (!reducedMotion) {
                    const dx = p.x - mouse.x;
                    const dy = p.y - mouse.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 160 && dist > 1) {
                        const force = (1 - dist / 160) * 0.45;
                        p.vx += (dx / dist) * force;
                        p.vy += (dy / dist) * force;
                    }

                    p.vx *= 0.96;
                    p.vy *= 0.96;
                    p.x += p.vx + (Math.random() - 0.5) * 0.04;
                    p.y += p.vy - 0.08;

                    if (p.x < -10) p.x = width + 10;
                    if (p.x > width + 10) p.x = -10;
                    if (p.y < -10) p.y = height + 10;
                    if (p.y > height + 10) p.y = -10;
                }

                const distToMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                const boost = distToMouse < 200 ? (1 - distToMouse / 200) * 0.45 : 0;
                const a = Math.min(0.9, p.alpha + boost);

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r + boost * 1.4, 0, Math.PI * 2);
                if (isDark) {
                    ctx.fillStyle = p.cyan ? `rgba(90, 209, 230, ${a})` : `rgba(61, 220, 151, ${a})`;
                } else {
                    ctx.fillStyle = p.cyan ? `rgba(2, 132, 199, ${a * 0.75})` : `rgba(15, 157, 99, ${a * 0.75})`;
                }
                ctx.fill();
            }

            if (!reducedMotion) {
                requestAnimationFrame(render);
            }
        };

        render();
    }

    /* ==========================================================================
       5. SCAN PIPELINE & ANIMATION
       ========================================================================== */
    async executeScanPipeline() {
        if (!this.selectedFile) {
            this.showToast('Please open, drop, or paste a leaf image first.', 'info');
            return;
        }

        const overlay = document.getElementById('scan-in-progress-overlay');
        const fillBar = document.getElementById('scan-bar-fill');
        const pctNum = document.getElementById('scan-pct-num');
        const statusText = document.getElementById('scan-status-text');

        if (overlay) overlay.classList.remove('hidden');

        try {
            // Concurrently kick off API prediction and scanning animation
            const apiPromise = window.plantAPI.predict(this.selectedFile, this.activePreset);

            await window.plantScanner.runScanAnimation({
                onProgress: (pct) => {
                    if (fillBar) fillBar.style.width = `${pct}%`;
                    if (pctNum) pctNum.textContent = `${pct}%`;
                },
                onStepChange: (index, step) => {
                    if (statusText) statusText.textContent = step.text;
                }
            });

            const result = await apiPromise;
            this.renderOutputDossier(result);
        } catch (err) {
            console.error('Scan execution error:', err);
            const fallbackResult = window.plantAPI.generateHeuristicResponse(this.selectedFile, performance.now() - 300);
            this.renderOutputDossier(fallbackResult);
        } finally {
            if (overlay) overlay.classList.add('hidden');
        }
    }

    /* ==========================================================================
       6. OUTPUT RENDERING (Detailed Diagnosis, Reason for Cause, Cures)
       ========================================================================== */
    renderOutputDossier(result) {
        this.lastDiagnosis = result;
        const diseaseInfo = PLANT_CLASSES_DB[result.className] || {
            crop: 'Agricultural Crop',
            disease: result.className.replace(/___/g, ' - ').replace(/_/g, ' '),
            pathogen: 'Identified Pathogen',
            severity: 'Moderate',
            isHealthy: result.className.toLowerCase().includes('healthy'),
            summary: 'Diagnosis generated via deep learning inference.',
            symptoms: ['Cellular foliar discoloration and lesion formation.'],
            organicTreatments: ['Prune symptomatic leaf tissue to prevent secondary infection.'],
            chemicalTreatments: ['Apply broad-spectrum registered horticultural fungicide.'],
            prevention: ['Sanitize cultural tools and regulate moisture.']
        };

        // Render leaf snapshot
        const specimenImg = document.getElementById('output-specimen-img');
        if (specimenImg && this.currentPreviewUrl) specimenImg.src = this.currentPreviewUrl;

        // Headline & taxonomies
        const headline = document.getElementById('output-disease-headline');
        const cropTag = document.getElementById('output-crop-tag');
        const pathogenTag = document.getElementById('output-pathogen-tag');
        const summary = document.getElementById('output-clinical-summary');
        const nameMini = document.getElementById('output-condition-name-mini');

        if (headline) headline.textContent = diseaseInfo.disease;
        if (cropTag) cropTag.textContent = diseaseInfo.crop;
        if (pathogenTag) pathogenTag.textContent = diseaseInfo.pathogen;
        if (summary) summary.textContent = diseaseInfo.summary;
        if (nameMini) nameMini.textContent = `${diseaseInfo.crop}: ${diseaseInfo.disease}`;

        // Severity indicator
        const pill = document.getElementById('output-severity-pill');
        if (pill) {
            if (diseaseInfo.isHealthy) {
                pill.className = 'pill ok';
                pill.innerHTML = '<span style="font-size:10px">●</span> PHYSIOLOGICALLY HEALTHY';
            } else if (diseaseInfo.severity === 'Critical') {
                pill.className = 'pill crit';
                pill.innerHTML = '<span style="font-size:10px">▲</span> CRITICAL PATHOGEN';
            } else if (diseaseInfo.severity === 'Severe') {
                pill.className = 'pill high';
                pill.innerHTML = '<span style="font-size:10px">⚠</span> HIGH SEVERITY';
            } else {
                pill.className = 'pill mod';
                pill.innerHTML = '<span style="font-size:10px">ℹ</span> MODERATE INFECTION';
            }
        }

        // Circular confidence dial (radius = 30)
        const confText = document.getElementById('output-confidence-svg-text');
        const confCircle = document.getElementById('output-confidence-svg-circle');
        if (confText) confText.textContent = `${result.confidence}%`;
        if (confCircle) {
            const circumference = 2 * Math.PI * 30;
            const offset = circumference - (result.confidence / 100) * circumference;
            confCircle.style.strokeDasharray = `${circumference}`;
            confCircle.style.strokeDashoffset = `${offset}`;
        }

        // Latency tag
        const latency = document.getElementById('output-latency-tag');
        if (latency) {
            latency.innerHTML = result.isLiveBackend
                ? `⚡ ${result.latencyMs}ms MobileNetV2 Inference`
                : `⚠ Offline Simulation (start main.py for live AI)`;
        }

        // REASON FOR CAUSE & ENVIRONMENTAL TRANSMISSION
        const causeDetail = document.getElementById('output-cause-detail');
        if (causeDetail) {
            const causeText = getDiseaseCause(diseaseInfo);
            causeDetail.innerHTML = `
                <p>${causeText}</p>
                <div class="note">
                    <b>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                        Environmental Proliferation Catalysts
                    </b>
                    <p>Favorable pathogenesis occurs under prolonged relative humidity, standing leaf wetness, inadequate canopy aeration, and mechanical or insect micro-abrasions.</p>
                    <div class="env-tags">
                        <span class="env-tag">💧 Relative Humidity &gt; 80%</span>
                        <span class="env-tag">🌧️ Foliar Wetness &gt; 6 hrs</span>
                        <span class="env-tag">💨 Wind & Splash Vectoring</span>
                        <span class="env-tag">✂️ Tool / Pruning Abrasions</span>
                    </div>
                </div>
            `;
        }

        // SUGGESTED CURES
        this.renderBulletList('output-organic-cures', diseaseInfo.organicTreatments);
        this.renderBulletList('output-chemical-cures', diseaseInfo.chemicalTreatments);
        this.renderBulletList('output-prevention-cures', diseaseInfo.prevention);

        // Softmax Probabilities List
        const candList = document.getElementById('output-candidates-list');
        if (candList && result.topPredictions) {
            candList.innerHTML = '';
            result.topPredictions.forEach((pred, idx) => {
                const info = PLANT_CLASSES_DB[pred.class];
                const cleanName = info ? `${info.crop} — ${info.disease}` : pred.class.replace(/___/g, ' - ').replace(/_/g, ' ');
                const isTop = idx === 0;

                const row = document.createElement('div');
                row.className = 'cand' + (isTop ? ' top' : '');
                row.innerHTML = `
                    <div>
                        <span><b style="color:var(--ink3);margin-right:6px">#${idx + 1}</b> ${cleanName}</span>
                        <span>${pred.confidence}%</span>
                    </div>
                    <div class="bar">
                        <i style="width:0%"></i>
                    </div>
                `;
                candList.appendChild(row);
                
                // Trigger smooth animated progress bar fill
                requestAnimationFrame(() => {
                    setTimeout(() => {
                        const bar = row.querySelector('.bar i');
                        if (bar) bar.style.width = `${pred.confidence}%`;
                    }, 40 * idx + 20);
                });
            });
        }

        // Navigate to Output Page
        this.navigateTo('output');
        this.showToast('Diagnostic dossier generated successfully.', 'success');
    }

    renderBulletList(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        if (!items || items.length === 0) {
            container.innerHTML = '<li>No specific protocols required.</li>';
            return;
        }
        items.forEach(text => {
            const li = document.createElement('li');
            li.className = '';
            li.innerHTML = `
                
                <span>${text}</span>
            `;
            container.appendChild(li);
        });
    }

    /* ==========================================================================
       7. SHARE ACTIONS (Share as Image, Share as PDF, Share as Text)
       ========================================================================== */
    initShareActions() {
        const shareImgBtn = document.getElementById('btn-share-image');
        const sharePdfBtn = document.getElementById('btn-share-pdf');
        const shareTxtBtn = document.getElementById('btn-share-text');

        if (shareImgBtn) {
            shareImgBtn.addEventListener('click', () => this.generateAndDownloadImageCard());
        }

        if (sharePdfBtn) {
            sharePdfBtn.addEventListener('click', () => window.print());
        }

        if (shareTxtBtn) {
            shareTxtBtn.addEventListener('click', () => this.copyDiagnosisAsText());
        }
    }

    copyDiagnosisAsText() {
        if (!this.lastDiagnosis) return;
        const info = PLANT_CLASSES_DB[this.lastDiagnosis.className] || {};
        const cause = getDiseaseCause(info);

        const text = `FLORA — PLANT PATHOLOGY REPORT
Date: ${new Date().toLocaleString()}
Crop: ${info.crop || 'Crop'}
Diagnosis: ${info.disease || this.lastDiagnosis.className}
Pathogen: ${info.pathogen || 'Pathogen'}
Severity: ${info.severity || 'Moderate'}
Confidence: ${this.lastDiagnosis.confidence}%

SUMMARY:
${info.summary || 'Pathological analysis completed.'}

REASON FOR CAUSE:
${cause}

SUGGESTED CURES:
1. Organic Treatments:
${(info.organicTreatments || []).map(t => `   • ${t}`).join('\n')}

2. Horticultural / Chemical Controls:
${(info.chemicalTreatments || []).map(t => `   • ${t}`).join('\n')}

3. Long-term Prevention:
${(info.prevention || []).map(t => `   • ${t}`).join('\n')}
`;

        navigator.clipboard.writeText(text).then(() => {
            this.showToast('Diagnostic report copied as text!', 'success');
            const shareTxtBtn = document.getElementById('btn-share-text');
            if (shareTxtBtn) {
                const orig = shareTxtBtn.innerHTML;
                shareTxtBtn.innerHTML = '<span>✓ Copied to clipboard!</span>';
                shareTxtBtn.style.borderColor = 'var(--acc)';
                shareTxtBtn.style.color = 'var(--acc)';
                setTimeout(() => {
                    shareTxtBtn.innerHTML = orig;
                    shareTxtBtn.style.borderColor = '';
                    shareTxtBtn.style.color = '';
                }, 2200);
            }
        });
    }

    generateAndDownloadImageCard() {
        if (!this.lastDiagnosis) return;
        const shareImgBtn = document.getElementById('btn-share-image');
        let origBtnHtml = '';
        if (shareImgBtn) {
            origBtnHtml = shareImgBtn.innerHTML;
            shareImgBtn.innerHTML = '<span>⏳ Exporting...</span>';
        }
        const info = PLANT_CLASSES_DB[this.lastDiagnosis.className] || {};
        const canvas = document.getElementById('certificate-export-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;

        // Dark background
        ctx.fillStyle = '#090a0d';
        ctx.fillRect(0, 0, w, h);

        // Grid border
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        // Header
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('Flora — Plant Pathology Diagnostic Card', 50, 70);

        ctx.fillStyle = '#10b981';
        ctx.font = '14px monospace';
        ctx.fillText(`DATE: ${new Date().toLocaleDateString()} | INFERENCE CONFIDENCE: ${this.lastDiagnosis.confidence}%`, 50, 100);

        ctx.strokeStyle = '#27272a';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(50, 120);
        ctx.lineTo(w - 50, 120);
        ctx.stroke();

        // Diagnosis Details
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '14px sans-serif';
        ctx.fillText('CROP CATEGORY:', 50, 160);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(info.crop || 'Crop', 50, 190);

        ctx.fillStyle = '#a1a1aa';
        ctx.font = '14px sans-serif';
        ctx.fillText('DIAGNOSED CONDITION:', 50, 240);
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(info.disease || this.lastDiagnosis.className, 50, 275);

        ctx.fillStyle = '#a1a1aa';
        ctx.font = '14px sans-serif';
        ctx.fillText('PATHOGEN STRAIN:', 50, 320);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'italic 16px sans-serif';
        ctx.fillText(info.pathogen || 'N/A', 50, 345);

        // Cause
        ctx.fillStyle = '#eab308';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('[ REASON FOR CAUSE ]', 50, 400);
        ctx.fillStyle = '#d4d4d8';
        ctx.font = '13px sans-serif';
        const cause = getDiseaseCause(info);
        this.wrapText(ctx, cause, 50, 430, w - 100, 22);

        // Cures summary
        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('[ TOP RECOMMENDED CURE ]', 50, 520);
        ctx.fillStyle = '#f4f4f5';
        ctx.font = '14px sans-serif';
        const topCure = (info.organicTreatments && info.organicTreatments[0]) || 'Inspect affected foliage.';
        ctx.fillText(`• ${topCure}`, 50, 550);

        // Footer
        ctx.fillStyle = '#52525b';
        ctx.font = '12px monospace';
        ctx.fillText('Generated by Flora Deep Convolutional Neural System', 50, 600);

        // Trigger Download
        const link = document.createElement('a');
        link.download = `flora-diagnosis-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();

        if (shareImgBtn && origBtnHtml) {
            setTimeout(() => {
                shareImgBtn.innerHTML = origBtnHtml;
            }, 1000);
        }

        this.showToast('Diagnostic card exported as PNG image!', 'success');
    }

    wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        const words = text.split(' ');
        let line = '';
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxWidth && n > 0) {
                ctx.fillText(line, x, y);
                line = words[n] + ' ';
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, x, y);
    }

    /* ==========================================================================
       8. TOAST NOTIFICATIONS
       ========================================================================== */
    showToast(message, type = 'info') {
        const toast = document.getElementById('app-toast');
        const text = document.getElementById('app-toast-text');
        const dot = document.getElementById('app-toast-dot');

        if (!toast || !text) return;
        text.textContent = message;

        if (dot) {
            if (type === 'success') dot.style.background = '#3ddc97';
            else if (type === 'error') dot.style.background = '#ff6b6b';
            else dot.style.background = '#5ad1e6';
        }

        toast.classList.remove('translate-y-24', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');

        if (this.toastTimer) clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
            toast.classList.remove('translate-y-0', 'opacity-100');
            toast.classList.add('translate-y-24', 'opacity-0');
        }, 2800);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new FloraApp();
    window.floraApp = window.app;
});


(function(){
 var l=document.getElementById('hero-leaf'); if(!l)return;
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, touched=false;
 function set(p){l.style.setProperty('--s',Math.max(4,Math.min(96,p))+'%')}
 if(reduce){set(50)}else{var t0=null;(function f(t){if(touched)return;t0=t0||t;var k=Math.min(1,(t-t0)/1800),e=1-Math.pow(1-k,3);set(96-46*e);if(k<1)requestAnimationFrame(f)})(performance.now())}
 function mv(e){touched=true;var r=l.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)}
 l.addEventListener('pointermove',mv);l.addEventListener('pointerdown',mv);
 var ab=document.getElementById('nav-about');
 if(ab)ab.addEventListener('click',function(){
  var go=function(){var s=document.getElementById('about-project-section');if(s)s.scrollIntoView({behavior:'smooth'})};
  if(window.floraApp&&floraApp.navigateTo){floraApp.navigateTo('landing');setTimeout(go,60)}else{var b=document.querySelector('.nav-btn[data-nav=landing]');b&&b.click();setTimeout(go,60)}
 });
})();
