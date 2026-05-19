/* ==========================================
   FUTURE AI / CYBERPUNK PORTFOLIO SCRIPT
   Agalya Subramaniam Portfolio Logic
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. PRELOADER & LOADING BAR SIMULATION
    // ==========================================
    const preloader = document.getElementById('preloader');
    const loaderBar = document.getElementById('loaderBar');
    const statusText = document.querySelector('.loader-status');
    
    const statusMessages = [
        'CONNECTING TO NEURAL NETWORK...',
        'DECRYPTING PORTFOLIO BIO-PACKETS...',
        'INITIALIZING SKILL COGNITIVE PROGRESSIONS...',
        'OPTIMIZING CYBERPUNK CSS SUB-LAYERS...',
        'SYSTEM READY. DEPLOYING INTERFACE...'
    ];
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('fade-out');
                // Trigger AOS initialization after load
                AOS.init({
                    duration: 1000,
                    easing: 'ease-out-cubic',
                    once: true,
                    mirror: false
                });
                // Initialize skill progress bars
                initSkillProgress();
            }, 500);
        }
        loaderBar.style.width = `${progress}%`;
        const msgIdx = Math.min(Math.floor(progress / 20), statusMessages.length - 1);
        statusText.textContent = statusMessages[msgIdx];
    }, 100);

    // ==========================================
    // 2. STICKY NAVBAR & ACTIVE SCROLL MONITOR
    // ==========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        // Sticky logic
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link logic
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSection) {
                link.classList.add('active');
            }
        });

        // Timeline Progress scroll effect
        updateTimelineProgress();
    });

    // ==========================================
    // 3. MOBILE HAMBURGER MENU
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==========================================
    // 4. CUSTOM CURSOR TRACKER (GSAP-POWERED)
    // ==========================================
    const cursorGlow = document.getElementById('customCursor');
    const cursorDot = document.getElementById('customCursorDot');

    if (cursorGlow && cursorDot) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursorDot, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: 'power2.out'
            });
            gsap.to(cursorGlow, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3,
                ease: 'power3.out'
            });
        });

        // Hover scale effects on interactive components
        const hoverables = document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .timeline-card, .theme-toggle, .music-control');
        hoverables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                gsap.to(cursorDot, { scale: 1.8, backgroundColor: '#ff007f', boxShadow: '0 0 15px #ff007f', duration: 0.2 });
                gsap.to(cursorGlow, { scale: 1.3, duration: 0.2 });
            });
            item.addEventListener('mouseleave', () => {
                gsap.to(cursorDot, { scale: 1.0, backgroundColor: '#06d6a0', boxShadow: '0 0 15px rgba(6, 214, 160, 0.4)', duration: 0.2 });
                gsap.to(cursorGlow, { scale: 1.0, duration: 0.2 });
            });
        });
    }

    // ==========================================
    // 5. NEON CYBERPUNK TYPING EFFECT (GSAP)
    // ==========================================
    const roles = [
        "Prompt Engineer",
        "Web Developer",
        "Generative AI Enthusiast",
        "Future Tech Innovator"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typingElement');

    function type() {
        const currentRole = roles[roleIndex];
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 1500; // Pause at end of role
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; // Brief pause before typing next
        }

        setTimeout(type, typeSpeed);
    }
    
    // Start typing after loader ends
    setTimeout(type, 1200);

    // ==========================================
    // 6. SCI-FI AMBIENT MUSIC (WEB AUDIO API SYNTH)
    // ==========================================
    const musicControl = document.getElementById('musicControl');
    const musicIcon = document.getElementById('musicIcon');
    let audioCtx = null;
    let synthInterval = null;
    let isPlaying = false;
    let masterGain = null;

    // Beautiful ambient drone notes (C minor 9th chords: C3, G3, Bb3, D4, Eb4)
    const frequencies = [130.81, 196.00, 233.08, 293.66, 311.13];

    function createAmbientSynth() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = audioCtx.createGain();
            masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
            masterGain.connect(audioCtx.destination);
        }

        // Fade in
        masterGain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 3.0);

        // Generate synthetic ambient textures
        synthInterval = setInterval(() => {
            if (!isPlaying) return;
            
            // Randomly pick a note
            const freq = frequencies[Math.floor(Math.random() * frequencies.length)];
            
            // Create oscillator
            const osc = audioCtx.createOscillator();
            const filter = audioCtx.createBiquadFilter();
            const gainNode = audioCtx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            
            // Soft filter envelope
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(400 + Math.random() * 300, audioCtx.currentTime);
            
            gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            
            // Connecting nodes
            osc.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(masterGain);
            
            // Envelope timing
            const attack = 2.0 + Math.random() * 2;
            const release = 4.0 + Math.random() * 3;
            const duration = attack + release;
            
            gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + attack);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
            
            osc.start(audioCtx.currentTime);
            osc.stop(audioCtx.currentTime + duration);
        }, 3000);
    }

    function stopAmbientSynth() {
        if (masterGain) {
            masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5);
        }
        setTimeout(() => {
            clearInterval(synthInterval);
        }, 1500);
    }

    musicControl.addEventListener('click', () => {
        if (!isPlaying) {
            isPlaying = true;
            musicControl.classList.add('playing');
            musicIcon.className = 'fas fa-volume-up';
            createAmbientSynth();
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
        } else {
            isPlaying = false;
            musicControl.classList.remove('playing');
            musicIcon.className = 'fas fa-volume-mute';
            stopAmbientSynth();
        }
    });

    // ==========================================
    // 7. 3D TILT MOUSE HOVER FOR CARDS
    // ==========================================
    const tiltCards = document.querySelectorAll('.tilt-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * 10; // Max 10 deg
            const rotateY = ((centerX - x) / centerX) * 10;
            
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `rotateX(0deg) rotateY(0deg) translateZ(0px)`;
        });
    });

    // ==========================================
    // 8. RADIAL SKILLS PROGRESS ANIMATIONS
    // ==========================================
    function initSkillProgress() {
        const skillCards = document.querySelectorAll('.skill-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    const radialContainer = card.querySelector('.progress-radial');
                    const percent = parseInt(radialContainer.getAttribute('data-percent'));
                    const bar = radialContainer.querySelector('.radial-bar');
                    const text = radialContainer.querySelector('.radial-percentage');
                    
                    // Stroke-dashoffset calculation: C = 2 * PI * r = 2 * 3.14159 * 40 = 251.3
                    const radius = 40;
                    const circumference = 2 * Math.PI * radius;
                    const offset = circumference - (percent / 100) * circumference;
                    
                    // Set dasharray & animate offset
                    bar.style.strokeDasharray = circumference;
                    bar.style.strokeDashoffset = offset;
                    
                    // Counter animation
                    let count = 0;
                    const counterInt = setInterval(() => {
                        if (count >= percent) {
                            text.textContent = `${percent}%`;
                            clearInterval(counterInt);
                        } else {
                            count++;
                            text.textContent = `${count}%`;
                        }
                    }, 15);
                    
                    observer.unobserve(card);
                }
            });
        }, { threshold: 0.1 });
        
        skillCards.forEach(card => observer.observe(card));
    }

    // ==========================================
    // 9. ANIMATED COUNTERS / STATISTICS
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let current = 0;
                const increment = target / 50;
                
                const updateCounter = () => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target + (target === 99 ? '%' : '+');
                    } else {
                        entry.target.textContent = Math.ceil(current) + (target === 99 ? '%' : '+');
                        requestAnimationFrame(updateCounter);
                    }
                };
                
                updateCounter();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => statsObserver.observe(stat));

    // ==========================================
    // 10. SCROLL PROGRESS & TIMELINE PROGRESS
    // ==========================================
    const scrollProgress = document.getElementById('scrollProgress');
    
    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        const currentScroll = window.scrollY;
        const scrollPct = (currentScroll / totalScroll) * 100;
        scrollProgress.style.width = `${scrollPct}%`;
    });

    function updateTimelineProgress() {
        const timeline = document.querySelector('.timeline-container');
        if (!timeline) return;
        
        const timelineProgress = document.getElementById('timelineProgress');
        const rect = timeline.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Calculate how much of the timeline is scrolled past the middle of the screen
        const startOffset = windowHeight / 2;
        const scrolledDistance = startOffset - rect.top;
        const totalHeight = rect.height;
        
        let pct = (scrolledDistance / totalHeight) * 100;
        pct = Math.max(0, Math.min(100, pct));
        
        timelineProgress.style.height = `${pct}%`;
        
        // Light up timeline nodes as progress goes down
        const nodes = document.querySelectorAll('.timeline-node');
        nodes.forEach(node => {
            const nodeTop = node.offsetTop;
            const timelineScrollTop = (pct / 100) * totalHeight;
            if (timelineScrollTop >= nodeTop - 50) {
                node.classList.add('active');
            } else {
                node.classList.remove('active');
            }
        });
    }

    // ==========================================
    // 11. SHIELD / CERTIFICATION BARCODE EFFECT
    // ==========================================
    const certCards = document.querySelectorAll('.cert-card');
    certCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const barcode = card.querySelector('.cert-barcode');
            // Randomize barcode lines on hover for sci-fi feel
            let codes = '';
            for (let i = 0; i < 15; i++) {
                codes += Math.random() > 0.4 ? '|' : ' ';
            }
            barcode.textContent = codes;
        });
    });

    // ==========================================
    // 12. PROJECT MODAL TRIGGERS
    // ==========================================
    const projectDetails = {
        1: {
            title: "AI in Education with Copilot",
            tag: "AI & EDUCATION",
            desc: "An advanced learning platform constructed to adapt to different cognitive capabilities and absorption speeds. Utilizing state-of-the-art Generative AI components, it creates custom academic plans for self-paced studies.",
            specs: [
                { label: "Neural Model", val: "Github Copilot & GPT-4 API" },
                { label: "Adaptability Vector", val: "Dynamic learning style assessment" },
                { label: "Resource Fetcher", val: "Automated curricular crawler" },
                { label: "Deployment Tech", val: "Vanilla JS, CSS Variables, HTML5" }
            ],
            linkDemo: "#",
            linkGit: "#"
        },
        2: {
            title: "AI Supply Chain Intelligence",
            tag: "SUPPLY CHAIN INTEGRATION",
            desc: "A smart administrative suite for grocery stores and department stores. It tracks current stock level cycles, assesses historical product trends using machine learning modeling, and outlines automated restock quotas to balance capital and demand.",
            specs: [
                { label: "AI Engines", val: "Proprietary predictive ML models" },
                { label: "Interface Layout", val: "Holographic dashboard views" },
                { label: "Optimization Target", val: "-22% Excess overhead reduction" },
                { label: "Tech Stack", val: "Python, Flask framework, Chart.js" }
            ],
            linkDemo: "#",
            linkGit: "#"
        }
    };

    const modal = document.getElementById('projectModal');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    function openModal(projectId) {
        const data = projectDetails[projectId];
        if (!data) return;

        let specsHtml = '';
        data.specs.forEach(spec => {
            specsHtml += `
                <div class="modal-info-item">
                    <span class="modal-info-label">${spec.label}</span>
                    <span class="modal-info-val">${spec.val}</span>
                </div>
            `;
        });

        modalContent.innerHTML = `
            <span class="modal-header-tag">// ${data.tag}</span>
            <h3 class="modal-proj-title">${data.title}</h3>
            <p class="modal-proj-desc">${data.desc}</p>
            <div class="modal-info-list">
                ${specsHtml}
            </div>
            <div class="project-links">
                <a href="${data.linkDemo}" class="btn-project-action" style="flex: 1;">
                    <span>Live Demo</span>
                    <i class="fas fa-external-link-alt"></i>
                </a>
                <a href="${data.linkGit}" class="btn-project-action" style="flex: 1;">
                    <span>GitHub</span>
                    <i class="fab fa-github"></i>
                </a>
            </div>
        `;
        modal.classList.add('active');
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const projId = btn.getAttribute('data-project');
            openModal(projId);
        });
    });

    function closeModal() {
        modal.classList.remove('active');
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // ==========================================
    // 13. THERMAL / MATRIX THEME SWITCHER
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('light-theme')) {
            themeIcon.className = 'fas fa-sun';
            themeIcon.style.color = '#ff007f';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeIcon.style.color = '#06d6a0';
        }
    });

    // ==========================================
    // 14. INTERACTIVE COMMS TRANSMISSION (FORM)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    const submitBtn = document.getElementById('submitBtn');
    const submitBtnText = submitBtn.querySelector('.btn-text');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable submission button
        submitBtn.disabled = true;
        submitBtnText.textContent = "UPLOADING PACKET...";
        
        // Simulating packet transmission
        setTimeout(() => {
            formFeedback.className = "form-feedback success";
            formFeedback.innerHTML = `<i class="fas fa-check-circle"></i> NEURAL DATA PACKET TRANSMITTED SUCCESSFULLY!`;
            
            // Clear inputs
            contactForm.reset();
            
            // Re-enable submit
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtnText.textContent = "TRANSMIT PACKET";
                formFeedback.innerHTML = "";
            }, 5000);
        }, 2000);
    });

    // ==========================================
    // 15. PARTICLES.JS CYBERPUNK SETUP
    // ==========================================
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": ["#9d4edd", "#06d6a0", "#3a86c8"]
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                },
                "opacity": {
                    "value": 0.4,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 2,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 130,
                    "color": "#9d4edd",
                    "opacity": 0.25,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": true,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 0.6
                        }
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    }

});
