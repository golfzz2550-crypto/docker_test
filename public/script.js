/**
 * FUTURISTIC CYBERNETIC INTERACTION ENGINE
 * Particle background, SPA router, 3D card tilt & live metrics
 */

document.addEventListener('DOMContentLoaded', () => {
    initParticleCanvas();
    initSciFiAudio();
    initNavigation();
    initMobileMenu();
    initHeaderScroll();
    init3DTilt();
    initAnimatedStats();
    initTerminalDemo();
    initSkillsBar();
    initDetailModal();
});

/* ==========================================================================
   1. CYBERNETIC PARTICLE CANVAS ENGINE
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        createParticles();
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1;
            this.color = Math.random() > 0.5 ? '#00f2fe' : '#4facfe';
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.x -= (dx / dist) * force * 2;
                    this.y -= (dy / dist) * force * 2;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    function createParticles() {
        particles = [];
        const count = Math.min(Math.floor((width * height) / 12000), 80);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        const maxDist = 130;
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    const opacity = (1 - dist / maxDist) * 0.25;
                    ctx.strokeStyle = `rgba(0, 242, 254, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach((particle) => {
            particle.update();
            particle.draw();
        });
        connectParticles();
        requestAnimationFrame(animate);
    }

    createParticles();
    animate();
}

/* ==========================================================================
   0. SCI-FI AUDIO SYNTHESIZER ENGINE (Web Audio API)
   ========================================================================== */
let audioCtx = null;
let sfxEnabled = true;

function initSciFiAudio() {
    const sfxBtn = document.getElementById('sfx-toggle');
    const sfxIcon = document.getElementById('sfx-icon');
    const sfxStatus = sfxBtn ? sfxBtn.querySelector('.sfx-status') : null;

    if (!sfxBtn) return;

    sfxBtn.addEventListener('click', () => {
        sfxEnabled = !sfxEnabled;
        if (sfxEnabled) {
            sfxBtn.classList.remove('muted');
            sfxBtn.classList.add('active');
            if (sfxIcon) sfxIcon.className = 'fa-solid fa-volume-high';
            if (sfxStatus) sfxStatus.textContent = 'SFX ON';
            playClickSound();
        } else {
            sfxBtn.classList.remove('active');
            sfxBtn.classList.add('muted');
            if (sfxIcon) sfxIcon.className = 'fa-solid fa-volume-xmark';
            if (sfxStatus) sfxStatus.textContent = 'SFX OFF';
        }
    });
}

function getAudioContext() {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
            audioCtx = new AudioContext();
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playHoverSound() {
    if (!sfxEnabled) return;
    try {
        const ctx = getAudioContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.04);

        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.04);
    } catch (e) {
        // Fallback gracefully if audio blocked
    }
}

function playClickSound() {
    if (!sfxEnabled) return;
    try {
        const ctx = getAudioContext();
        if (!ctx) return;

        // Tone 1: Sci-fi pulse
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(440, ctx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);

        gain1.gain.setValueAtTime(0.08, ctx.currentTime);
        gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

        osc1.connect(gain1);
        gain1.connect(ctx.destination);

        osc1.start();
        osc1.stop(ctx.currentTime + 0.08);

        // Tone 2: Sub bass blip
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(120, ctx.currentTime);
        osc2.frequency.linearRampToValueAtTime(60, ctx.currentTime + 0.06);

        gain2.gain.setValueAtTime(0.1, ctx.currentTime);
        gain2.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.06);

        osc2.connect(gain2);
        gain2.connect(ctx.destination);

        osc2.start();
        osc2.stop(ctx.currentTime + 0.06);
    } catch (e) {
        // Fallback gracefully
    }
}

/* ==========================================================================
   2. NAVIGATION & SPA ROUTER & SLIDING PILL SLIDER
   ========================================================================== */
function initNavigation() {
    const navButtons = document.querySelectorAll('[data-tab]');
    const sections = document.querySelectorAll('.content-section');
    const pill = document.getElementById('nav-pill');

    function updatePillPosition(tabId) {
        if (!pill) return;
        const activeDesktopBtn = document.querySelector(`.nav-links .nav-btn[data-tab="${tabId}"]`);
        if (activeDesktopBtn) {
            pill.style.left = `${activeDesktopBtn.offsetLeft}px`;
            pill.style.width = `${activeDesktopBtn.offsetWidth}px`;
            pill.style.opacity = '1';
        } else {
            pill.style.opacity = '0';
        }
    }

    function switchTab(tabId) {
        // Update Nav Buttons
        navButtons.forEach(btn => {
            if (btn.getAttribute('data-tab') === tabId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update Sections
        sections.forEach(sec => {
            if (sec.id === tabId) {
                sec.classList.add('active');
            } else {
                sec.classList.remove('active');
            }
        });

        // Update Sliding Hologram Pill
        updatePillPosition(tabId);

        // Trigger section specific animations
        if (tabId === 'about') {
            initSkillsBar();
        } else if (tabId === 'home') {
            initAnimatedStats();
        }

        // Update URL Hash without scroll jump
        history.replaceState(null, null, `#${tabId}`);
    }

    // Attach click and hover events to all nav buttons
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            playClickSound();
            const tabId = btn.getAttribute('data-tab');
            switchTab(tabId);

            // Close mobile menu if open
            closeMobileMenu();
        });

        btn.addEventListener('mouseenter', () => {
            playHoverSound();
        });
    });

    // Handle Window Resize for Pill repositioning
    window.addEventListener('resize', () => {
        const activeBtn = document.querySelector('.nav-links .nav-btn.active');
        if (activeBtn) {
            const currentTab = activeBtn.getAttribute('data-tab');
            updatePillPosition(currentTab);
        }
    });

    // Check initial hash
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && (initialHash === 'home' || initialHash === 'about')) {
        switchTab(initialHash);
    } else {
        switchTab('home');
    }
}

/* ==========================================================================
   2B. MOBILE HAMBURGER MENU DRAWER
   ========================================================================== */
function closeMobileMenu() {
    const mobileOverlay = document.getElementById('mobile-menu');
    const hamburgerBtn = document.getElementById('hamburger-toggle');
    if (mobileOverlay) mobileOverlay.classList.remove('open');
    if (hamburgerBtn) hamburgerBtn.classList.remove('active');
    document.body.style.overflow = '';
}

function initMobileMenu() {
    const hamburgerBtn = document.getElementById('hamburger-toggle');
    const mobileOverlay = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('mobile-close');

    if (!hamburgerBtn || !mobileOverlay) return;

    hamburgerBtn.addEventListener('click', () => {
        playClickSound();
        const isOpen = mobileOverlay.classList.contains('open');
        if (isOpen) {
            closeMobileMenu();
        } else {
            mobileOverlay.classList.add('open');
            hamburgerBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            playClickSound();
            closeMobileMenu();
        });
    }

    mobileOverlay.addEventListener('click', (e) => {
        if (e.target === mobileOverlay) {
            playClickSound();
            closeMobileMenu();
        }
    });
}

/* ==========================================================================
   2C. HEADER SCROLL EFFECT
   ========================================================================== */
function initHeaderScroll() {
    const navbar = document.getElementById('main-navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   3. 3D TILT EFFECT
   ========================================================================== */
function init3DTilt() {
    const tiltCards = document.querySelectorAll('.feature-card, .profile-card, .glass-card-hero');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

/* ==========================================================================
   4. ANIMATED STATS COUNTER
   ========================================================================== */
function initAnimatedStats() {
    const statElements = document.querySelectorAll('.stat-number');

    statElements.forEach(el => {
        const targetStr = el.getAttribute('data-target');
        if (!targetStr) return;

        const hasPercent = targetStr.includes('%');
        const hasPlus = targetStr.includes('+');
        const hasMs = targetStr.includes('ms');

        const targetNum = parseFloat(targetStr.replace(/[^0-9.]/g, ''));
        let currentNum = 0;
        const duration = 1200;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = targetNum / steps;

        const timer = setInterval(() => {
            currentNum += increment;
            if (currentNum >= targetNum) {
                currentNum = targetNum;
                clearInterval(timer);
            }

            let formatted = hasPercent ? currentNum.toFixed(1) : Math.floor(currentNum);
            if (hasPercent) formatted += '%';
            if (hasPlus) formatted += '+';
            if (hasMs) formatted += 'ms';

            el.textContent = formatted;
        }, stepTime);
    });
}

/* ==========================================================================
   5. SKILLS PROGRESS BARS
   ========================================================================== */
function initSkillsBar() {
    const skillFills = document.querySelectorAll('.skill-fill');
    skillFills.forEach(fill => {
        const level = fill.getAttribute('data-level');
        setTimeout(() => {
            fill.style.width = level + '%';
        }, 100);
    });
}

/* ==========================================================================
   6. LIVE TERMINAL SIMULATOR (IT NVC MONITOR)
   ========================================================================== */
function initTerminalDemo() {
    const terminalLogs = document.getElementById('terminal-logs');
    if (!terminalLogs) return;

    const logs = [
        '🎓 [IT NVC] แผนกเทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษานครศรีธรรมราช Online',
        '⚡ [NODE JS] IT Server Container running on Port 3000',
        '💻 [CURRICULUM] Fullstack Web & Cloud Network Architecture Active',
        '🛡️ [SECURITY] Cyber Security Lab Shield - SSL/TLS 1.3 Strict Standard',
        '🚀 [PERFORMANCE] Response time 1.1ms | 100% High Efficiency'
    ];

    let index = 0;
    setInterval(() => {
        const p = document.createElement('div');
        p.className = 'cmd-response';
        p.innerHTML = `<span class="cmd-prompt">root@it-nvc-server:~#</span> ${logs[index]}`;
        terminalLogs.appendChild(p);

        // Keep max 6 logs
        while (terminalLogs.children.length > 6) {
            terminalLogs.removeChild(terminalLogs.firstChild);
        }

        index = (index + 1) % logs.length;
    }, 3000);
}

/* ==========================================================================
   7. CYBER HOLOGRAPHIC DETAIL MODAL ENGINE
   ========================================================================== */
function initDetailModal() {
    const modal = document.getElementById('cyber-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBadge = document.getElementById('modal-badge');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.getElementById('modal-close');
    const okBtn = document.getElementById('modal-ok-btn');
    const clickableCards = document.querySelectorAll('[data-detail]');

    if (!modal) return;

    const modalData = {
        software: {
            badge: 'IT CURRICULUM • FULLSTACK SOFTWARE',
            title: 'Software & Web Engineering',
            content: `
                <img src="assets/it_nvc_lab_detail.jpg" alt="Software Dev" class="modal-img-banner">
                <p>หลักสูตรเจาะลึกการพัฒนาซอฟต์แวร์และเว็บแอปพลิเคชันยุคใหม่ สำหรับนักศึกษาแผนกเทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษานครศรีธรรมราช เน้นการเรียนรู้จากการลงมือปฏิบัติจริง (Hands-on Learning)</p>
                <div class="modal-section-title"><i class="fa-solid fa-book-bookmark"></i> รายวิชาและหัวข้อเรียนรู้หลัก:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-code"></i> <b>การเขียนโปรแกรมคอมพิวเตอร์:</b> ปูพื้นฐาน Logic, Algorithm, Python & Modern JavaScript (ES6+)</li>
                    <li><i class="fa-brands fa-html5"></i> <b>Web Front-End Engineering:</b> พัฒนา UI/UX ด้วย HTML5, CSS3, Responsive Grid & Flexbox</li>
                    <li><i class="fa-brands fa-node-js"></i> <b>Node.js Back-End Architecture:</b> สร้าง RESTful APIs, Event Loop, Server Routing</li>
                    <li><i class="fa-brands fa-docker"></i> <b>Containerization & Git:</b> การจำลองสภาพแวดล้อมระบบด้วย Docker และ Version Control ด้วย Git/GitHub</li>
                </ul>
                <div class="modal-section-title"><i class="fa-solid fa-screwdriver-wrench"></i> ซอฟต์แวร์และเครื่องมือที่ใช้เรียน:</div>
                <div class="modal-tags-group">
                    <span class="modal-tool-tag"><i class="fa-solid fa-terminal"></i> VS Code</span>
                    <span class="modal-tool-tag"><i class="fa-brands fa-docker"></i> Docker Desktop</span>
                    <span class="modal-tool-tag"><i class="fa-brands fa-git-alt"></i> Git / GitHub</span>
                    <span class="modal-tool-tag"><i class="fa-solid fa-paper-plane"></i> Postman</span>
                    <span class="modal-tool-tag"><i class="fa-brands fa-figma"></i> Figma</span>
                </div>
                <div class="modal-section-title"><i class="fa-solid fa-user-tie"></i> แนวทางอาชีพในอนาคต:</div>
                <p style="color:var(--text-muted); font-size:0.95rem;">Fullstack Web Developer, Front-End Developer, Back-End Engineer, Mobile App Developer, DevOps Junior</p>
            `
        },
        network: {
            badge: 'IT CURRICULUM • NETWORK & CLOUD',
            title: 'Network & Cloud Architecture',
            content: `
                <img src="assets/it_nvc_hero.jpg" alt="Network & Cloud" class="modal-img-banner">
                <p>การออกแบบ วางโครงสร้าง และบริหารจัดการระบบเครือข่ายคอมพิวเตอร์ในองค์กร คลาวด์คอมพิวติ้ง และระบบปฏิบัติการเซิร์ฟเวอร์ด้วยมาตรฐานสากล</p>
                <div class="modal-section-title"><i class="fa-solid fa-book-bookmark"></i> รายวิชาและหัวข้อเรียนรู้หลัก:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-network-wired"></i> <b>Computer Network Fundamentals:</b> แบบจำลอง OSI Model, TCP/IP, IP Addressing & Subnetting</li>
                    <li><i class="fa-solid fa-server"></i> <b>Server Administration:</b> ติดตั้งและดูแลระบบปฏิบัติการ Linux (Ubuntu/Debian) & Windows Server</li>
                    <li><i class="fa-solid fa-cloud"></i> <b>Cloud Computing & Microservices:</b> การวางระบบคลาวด์ การจัดการตู้ Container และ Virtualization</li>
                    <li><i class="fa-solid fa-shield-halved"></i> <b>Network Security & Router/Switch:</b> การกำหนดค่า Router, Switch, VLAN และ Firewall</li>
                </ul>
                <div class="modal-section-title"><i class="fa-solid fa-screwdriver-wrench"></i> เครื่องมือที่ใช้ในการเรียน:</div>
                <div class="modal-tags-group">
                    <span class="modal-tool-tag"><i class="fa-solid fa-diagram-project"></i> Cisco Packet Tracer</span>
                    <span class="modal-tool-tag"><i class="fa-solid fa-network-wired"></i> Wireshark</span>
                    <span class="modal-tool-tag"><i class="fa-brands fa-linux"></i> Ubuntu Server</span>
                    <span class="modal-tool-tag"><i class="fa-solid fa-gears"></i> Nginx Web Server</span>
                </div>
                <div class="modal-section-title"><i class="fa-solid fa-user-tie"></i> แนวทางอาชีพในอนาคต:</div>
                <p style="color:var(--text-muted); font-size:0.95rem;">Network Engineer, System Administrator, Cloud Specialist, Network Security Engineer</p>
            `
        },
        security: {
            badge: 'IT CURRICULUM • CYBER SECURITY',
            title: 'Cybersecurity & Data System',
            content: `
                <img src="assets/it_nvc_lab_detail.jpg" alt="Cyber Security" class="modal-img-banner">
                <p>ศึกษาการปกป้องระบบสารสนเทศ ตรวจจับภัยคุกคามทางไซเบอร์ การบริหารจัดการฐานข้อมูลขนาดใหญ่ และความมั่นคงปลอดภัยข้อมูล</p>
                <div class="modal-section-title"><i class="fa-solid fa-book-bookmark"></i> รายวิชาและหัวข้อเรียนรู้หลัก:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-shield-cat"></i> <b>Cybersecurity Essentials:</b> หลักการความปลอดภัยไซเบอร์ การป้องกันการโจมตีทางเครือข่าย</li>
                    <li><i class="fa-solid fa-database"></i> <b>Database Architecture & SQL:</b> การออกแบบฐานข้อมูลเชิงสัมพันธ์ MySQL / PostgreSQL</li>
                    <li><i class="fa-solid fa-key"></i> <b>Data Encryption & Auth:</b> การเข้ารหัสข้อมูล SSL/TLS, Hashing, OAuth2 & JWT Authentication</li>
                    <li><i class="fa-solid fa-chart-line"></i> <b>Data Systems & Analytics:</b> การวิเคราะห์ข้อมูลเพื่อการตัดสินใจและระบบสารสนเทศเพื่อการจัดการ</li>
                </ul>
                <div class="modal-section-title"><i class="fa-solid fa-screwdriver-wrench"></i> เครื่องมือที่ใช้ในการเรียน:</div>
                <div class="modal-tags-group">
                    <span class="modal-tool-tag"><i class="fa-solid fa-database"></i> MySQL Workbench</span>
                    <span class="modal-tool-tag"><i class="fa-solid fa-bug"></i> Wireshark Network Analyzer</span>
                    <span class="modal-tool-tag"><i class="fa-brands fa-python"></i> Python Data Analysis</span>
                    <span class="modal-tool-tag"><i class="fa-solid fa-lock"></i> OpenSSL</span>
                </div>
                <div class="modal-section-title"><i class="fa-solid fa-user-tie"></i> แนวทางอาชีพในอนาคต:</div>
                <p style="color:var(--text-muted); font-size:0.95rem;">Cybersecurity Analyst, Database Administrator (DBA), Security Auditor, Data Analyst</p>
            `
        },
        'dept-degrees': {
            badge: 'DEPARTMENT DIRECTORY • PROGRAMS & DEGREES',
            title: 'หลักสูตรและระดับการศึกษา แผนกเทคโนโลยีสารสนเทศ',
            content: `
                <img src="assets/it_nvc_faculty_lab.jpg" alt="Programs and Degrees" class="modal-img-banner">
                <p>แผนกเทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษานครศรีธรรมราช เปิดสอนหลักสูตรตามมาตรฐานสำนักงานคณะกรรมการการอาชีวศึกษา (สอศ.) เน้นทักษะวิชาชีพและการปฏิบัติงานจริง</p>
                <div class="modal-section-title"><i class="fa-solid fa-graduation-cap"></i> 1. ระดับประกาศนียบัตรวิชาชีพ (ปวช.):</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-laptop-code"></i> <b>สาขาวิชาเทคโนโลยีสารสนเทศ (รับผู้จบ ม.3 / เรียน 3 ปี):</b> ปูพื้นฐานการเขียนโปรแกรม โครงสร้างคอมพิวเตอร์ ระบบเครือข่ายพื้นฐาน การซ่อมบำรุงและบริการไอที</li>
                </ul>
                <div class="modal-section-title"><i class="fa-solid fa-graduation-cap"></i> 2. ระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.):</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-code-branch"></i> <b>กลุ่มวิชาพัฒนาซอฟต์แวร์และเว็บ (Fullstack Web & Software):</b> พัฒนาเว็บแอปพลิเคชัน Node.js, Docker, ระบบฐานข้อมูล และแอปมือถือ</li>
                    <li><i class="fa-solid fa-network-wired"></i> <b>กลุ่มวิชาระบบเครือข่ายและคลาวด์ (Network & Cloud):</b> การออกแบบระบบเครือข่ายเซิร์ฟเวอร์ ความปลอดภัยไซเบอร์ และคลาวด์คอมพิวติ้ง</li>
                </ul>
                <div class="modal-section-title"><i class="fa-solid fa-graduation-cap"></i> 3. ระดับปริญญาตรี (สายเทคโนโลยี/ต่อเนื่อง):</div>
                <p style="color:var(--text-muted); font-size:0.95rem;">หลักสูตรเทคโนโลยีบัณฑิต (ทล.บ.) ต่อยอดสำหรับผู้สำเร็จการศึกษา ปวส. เข้าศึกษาต่อ 2 ปี รับวุฒิปริญญาตรีสายเทคโนโลยีสารสนเทศ</p>
            `
        },
        'dept-labs': {
            badge: 'DEPARTMENT DIRECTORY • LABS & FACILITIES',
            title: 'ห้องปฏิบัติการและสิ่งอำนวยความสะดวก Cyber Lab',
            content: `
                <img src="assets/it_nvc_hero.jpg" alt="Cyber Labs" class="modal-img-banner">
                <p>แผนกจัดเตรียมห้องปฏิบัติการคอมพิวเตอร์และเซิร์ฟเวอร์ระบบปิดประมวลผลความเร็วสูง รองรับการฝึกปฏิบัติงานจริงตลอดการศึกษา</p>
                <div class="modal-section-title"><i class="fa-solid fa-desktop"></i> ห้องปฏิบัติการไฮไลต์ในแผนก:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-code"></i> <b>Cyber Software Development Lab:</b> คอมพิวเตอร์ประมวลผลสูง 45 เครื่อง พร้อมระบบจำลอง Docker, Node.js Runtime และเครื่องมือพัฒนาซอฟต์แวร์เต็มรูปแบบ</li>
                    <li><i class="fa-solid fa-server"></i> <b>Cloud Network & Server Infrastructure Lab:</b> ตู้แร็คเซิร์ฟเวอร์จำลอง, Cisco Routers/Switches, สายไฟเบอร์ออปติก และอุปกรณ์ทดสอบสัญญาณเครือข่าย</li>
                    <li><i class="fa-solid fa-shield-halved"></i> <b>Cybersecurity & IoT Innovation Lab:</b> สภาพแวดล้อมจำลอง Ethical Hacking, การตรวจจับภัยคุกคามไซเบอร์ และบอร์ดพัฒนา ไมโครคอนโทรลเลอร์ IoT</li>
                </ul>
                <div class="modal-section-title"><i class="fa-solid fa-wifi"></i> สิ่งอำนวยความสะดวกเพิ่มเติม:</div>
                <div class="modal-tags-group">
                    <span class="modal-tool-tag"><i class="fa-solid fa-bolt"></i> High-Speed Fiber Internet</span>
                    <span class="modal-tool-tag"><i class="fa-solid fa-server"></i> Local Cloud Data Node</span>
                    <span class="modal-tool-tag"><i class="fa-solid fa-print"></i> 3D Printer & Maker Lab</span>
                </div>
            `
        },
        'dept-faculty': {
            badge: 'DEPARTMENT DIRECTORY • FACULTY & STAFF',
            title: 'คณะครูและบุคลากร แผนกเทคโนโลยีสารสนเทศ',
            content: `
                <img src="assets/it_nvc_faculty_lab.jpg" alt="Faculty and Staff" class="modal-img-banner">
                <p>คณาจารย์ผู้เชี่ยวชาญที่มีความรู้และประสบการณ์ตรงในสายงานไอที พร้อมให้คำปรึกษาและดูแลการเรียนการสอนอย่างใกล้ชิด</p>
                <div class="modal-section-title"><i class="fa-solid fa-user-tie"></i> โครงสร้างการบริหารแผนกวิชา:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-star"></i> <b>หัวหน้าแผนกวิชาเทคโนโลยีสารสนเทศ:</b> อ.ผู้เชี่ยวชาญการบริหารยุทธศาสตร์การศึกษาและเทคโนโลยีดิจิทัล</li>
                    <li><i class="fa-solid fa-laptop-code"></i> <b>คณาจารย์ประจำสาขาซอฟต์แวร์ & Web Engineering:</b> ทีมอาจารย์ผู้เชี่ยวชาญ Fullstack Node.js, Python, Database Systems</li>
                    <li><i class="fa-solid fa-network-wired"></i> <b>คณาจารย์ประจำสาขา Network & Cybersecurity:</b> ทีมอาจารย์ผู้เชี่ยวชาญ Cisco CCNA, Linux Server Admin & Cyber Security</li>
                    <li><i class="fa-solid fa-headset"></i> <b>เจ้าหน้าที่เทคนิคประจำห้องปฏิบัติการ:</b> ดูแลระบบคอมพิวเตอร์และเครือข่ายพร้อมให้บริการตลอดเวลา</li>
                </ul>
            `
        },
        'dept-projects': {
            badge: 'DEPARTMENT DIRECTORY • SHOWCASE & MOU',
            title: 'ผลงานนักศึกษา โครงงานนวัตกรรม และความร่วมมือ MOU',
            content: `
                <img src="assets/it_nvc_lab_detail.jpg" alt="Student Projects" class="modal-img-banner">
                <p>นักศึกษาแผนกเทคโนโลยีสารสนเทศ อาชีวนครศรีฯ สร้างสรรค์ผลงานนวัตกรรมดิจิทัลระดับรางวัล พร้อมโอกาสฝึกงานในบริษัทชั้นนำ</p>
                <div class="modal-section-title"><i class="fa-solid fa-trophy"></i> ผลงานและรางวัลเด่น:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-award"></i> <b>รางวัลชนะเลิศสิ่งประดิษฐ์ซอฟต์แวร์นวัตกรรม:</b> ระบบบริหารจัดการสารสนเทศองค์กรและ IoT Smart College</li>
                    <li><i class="fa-solid fa-mobile-screen-button"></i> <b>Student Fullstack Showcase:</b> ระบบเว็บแอปพลิเคชัน E-Commerce และแอปพลิเคชันมือถือฝีมือนักเรียน IT NVC</li>
                    <li><i class="fa-solid fa-handshake-angle"></i> <b>ความร่วมมือ MOU กับสถานประกอบการ:</b> เครือข่ายฝึกงานวิชาชีพกับบริษัทไอทีชั้นนำในจังหวัดนครศรีธรรมราชและภาคใต้ (โอกาสได้งานสูงถึง 100%)</li>
                </ul>
            `
        },
        'nvc-vision': {
            badge: 'ABOUT IT NVC • VISION & MISSION',
            title: 'วิสัยทัศน์ แผนกเทคโนโลยีสารสนเทศ',
            content: `
                <img src="assets/it_nvc_hero.jpg" alt="IT NVC Vision" class="modal-img-banner">
                <p><b>วิทยาลัยอาชีวศึกษานครศรีธรรมราช แผนกเทคโนโลยีสารสนเทศ</b> มุ่งมั่นพัฒนาและผลิตกำลังคนระดับวิชาชีพด้านเทคโนโลยีสารสนเทศให้มีความเชี่ยวชาญ มีคุณธรรม จริยธรรม พร้อมก้าวสู่การทำงานในยุคเศรษฐกิจดิจิทัล</p>
                <div class="modal-section-title"><i class="fa-solid fa-bullseye"></i> พันธกิจหลัก 4 ประการ:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-check"></i> 1. จัดการเรียนการสอนเน้นการปฏิบัติจริง ร่วมมือกับสถานประกอบการชั้นนำ</li>
                    <li><i class="fa-solid fa-check"></i> 2. สนับสนุนให้นักศึกษาพัฒนาโครงงานนวัตกรรมดิจิทัลและซอฟต์แวร์ระดับประเทศ</li>
                    <li><i class="fa-solid fa-check"></i> 3. จัดเตรียมห้องปฏิบัติการคอมพิวเตอร์และระบบไซเบอร์แล็บที่ทันสมัย</li>
                    <li><i class="fa-solid fa-check"></i> 4. เสริมสร้างทักษะความรู้มาตรฐานวิชาชีพไอทีระดับสากล</li>
                </ul>
            `
        },
        'skill-docker': {
            badge: 'IT TECH MATRIX • CONTAINERIZATION',
            title: 'Docker & Containerization System',
            content: `
                <p>เรียนรู้เทคโนโลยี Container การจำลองสภาพแวดล้อมของแอปพลิเคชันอย่างเป็นเอกเทศ (Isolation) เพื่อการพัฒนา ทดสอบ และ Deploy ซอฟต์แวร์ได้อย่างรวดเร็ว ไร้ปัญหา Environment Mismatch</p>
                <div class="modal-section-title"><i class="fa-solid fa-cubes"></i> สิ่งที่จะได้เรียนรู้:</div>
                <ul class="modal-list">
                    <li><i class="fa-brands fa-docker"></i> Dockerfile & Image Building</li>
                    <li><i class="fa-solid fa-layer-group"></i> Docker Compose Multi-Container Orchestration</li>
                    <li><i class="fa-solid fa-database"></i> Volume Persistence & Docker Networking</li>
                </ul>
            `
        },
        'skill-node': {
            badge: 'IT TECH MATRIX • BACKEND ENGINE',
            title: 'Fullstack Node.js Engine',
            content: `
                <p>แพลตฟอร์มการประมวลผลฝั่งเซิร์ฟเวอร์ด้วย JavaScript (Non-blocking I/O Event Loop) มีประสิทธิภาพสูง รองรับคำขอจำนวนมากได้พร้อมกันอย่างรวดเร็ว</p>
                <div class="modal-section-title"><i class="fa-solid fa-bolt"></i> สิ่งที่จะได้เรียนรู้:</div>
                <ul class="modal-list">
                    <li><i class="fa-brands fa-node-js"></i> HTTP Server & Native Routing Architecture</li>
                    <li><i class="fa-solid fa-gears"></i> Express.js & RESTful API Design</li>
                    <li><i class="fa-solid fa-lock"></i> Asynchronous File Handling & Security Headers</li>
                </ul>
            `
        },
        'skill-mysql': {
            badge: 'IT TECH MATRIX • DATA ARCHITECTURE',
            title: 'MySQL & Data Systems',
            content: `
                <p>ระบบบริหารจัดการฐานข้อมูลเชิงสัมพันธ์ (RDBMS) ยอดนิยมระดับโลกที่มีเสถียรภาพสูง ประมวลผลคิวรีข้อมูลได้อย่างรวดเร็วและปลอดภัย</p>
                <div class="modal-section-title"><i class="fa-solid fa-database"></i> สิ่งที่จะได้เรียนรู้:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-table"></i> Database Design & ER-Diagram Modeling</li>
                    <li><i class="fa-solid fa-terminal"></i> Advanced SQL Queries (JOINs, Indexes, Transactions)</li>
                    <li><i class="fa-solid fa-shield-halved"></i> Database Security & Backup Management</li>
                </ul>
            `
        },
        'skill-ui': {
            badge: 'IT TECH MATRIX • DESIGN SYSTEM',
            title: 'Glassmorphism UI/UX Design',
            content: `
                <p>การออกแบบอินเทอร์เฟซสไตล์อนาคตด้วยกระจกโปร่งแสง (Frosted Glass) ผสานแสงนีออนสะท้อนและ Micro-animations เพื่อสร้างประสบการณ์ผู้ใช้ระดับพรีเมียม</p>
                <div class="modal-section-title"><i class="fa-solid fa-wand-magic-sparkles"></i> สิ่งที่จะได้เรียนรู้:</div>
                <ul class="modal-list">
                    <li><i class="fa-solid fa-palette"></i> Modern CSS Backdrop-Filter & Blur Effects</li>
                    <li><i class="fa-solid fa-mobile-screen"></i> Responsive UI Design & Mobile First Layout</li>
                    <li><i class="fa-solid fa-cubes-stacked"></i> User Experience (UX) Architecture & Prototyping</li>
                </ul>
            `
        },
        'stat-standard': {
            badge: 'IT NVC METRIC',
            title: '100% มาตรฐานการศึกษาวิชาชีพ',
            content: `<p>แผนกเทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษานครศรีธรรมราช ผ่านการรับรองการประกันคุณภาพการศึกษา และการประเมินมาตรฐานวิชาชีพระดับดีเยี่ยม</p>`
        },
        'stat-students': {
            badge: 'IT NVC METRIC',
            title: '500+ เครือข่ายนักศึกษา IT',
            content: `<p>สร้างเครือข่ายนักศึกษาและศิษย์เก่าสายเทคโนโลยีสารสนเทศที่ทำงานในองค์กรเอกชนและภาครัฐทั่วประเทศ</p>`
        },
        'stat-jobs': {
            badge: 'IT NVC METRIC',
            title: '100% โอกาสได้งานสายเทคโนโลยี',
            content: `<p>ผู้สำเร็จการศึกษาได้รับการตอบรับเข้าทำงานในสายงานโปรแกรมเมอร์ วิศวกรเครือข่าย และไอทีซัพพอร์ต หรือศึกษาต่อในระดับปริญญาตรีอย่างต่อเนื่อง</p>`
        },
        'stat-labs': {
            badge: 'IT NVC METRIC',
            title: '24/7 ห้องปฏิบัติการ Cyber Lab',
            content: `<p>มีห้องปฏิบัติการคอมพิวเตอร์และเซิร์ฟเวอร์ระบบรันไทม์จำลอง พร้อมอินเทอร์เน็ตความเร็วสูงเพื่อการเรียนรู้และพัฒนาโปรเจกต์ตลอดเวลา</p>`
        },
        'timeline-2026': {
            badge: 'IT NVC MILESTONE 2026',
            title: 'Cyber Glass UI & Docker Compose Integration',
            content: `<p>ปี 2026: เปิดตัวแพลตฟอร์มเรียนรู้ยุคใหม่ด้วยสถาปัตยกรรม Cyber Glassmorphism และการเชื่อมโยงระบบผ่าน Docker Compose ไร้รอยต่อ</p>`
        },
        'timeline-2025': {
            badge: 'IT NVC MILESTONE 2025',
            title: 'MySQL 8.4 Database Containerization',
            content: `<p>ปี 2025: ยกระดับระบบฐานข้อมูลของแผนกขึ้นสู่ตู้ Container ความเร็วสูง รองรับการจัดเก็บข้อมูลการเรียนการสอนที่มีความปลอดภัยขั้นสูง</p>`
        },
        'timeline-2024': {
            badge: 'IT NVC MILESTONE 2024',
            title: 'Core Node.js HTTP Server Setup',
            content: `<p>ปี 2024: พัฒนารากฐานระบบเซิร์ฟเวอร์น้ำหนักเบา Node.js Native HTTP Server เพื่อการส่งมอบสื่อการเรียนรู้อย่างฉับไว</p>`
        }
    };

    function openModal(key) {
        const data = modalData[key] || {
            badge: 'IT NVC DETAIL',
            title: 'รายละเอียดข้อมูล',
            content: '<p>กำลังโหลดข้อมูลรายละเอียดเพิ่มเติม...</p>'
        };

        if (modalBadge) modalBadge.textContent = data.badge;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalBody) modalBody.innerHTML = data.content;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        playClickSound();
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        playClickSound();
    }

    clickableCards.forEach(card => {
        card.addEventListener('click', () => {
            const key = card.getAttribute('data-detail');
            if (key) {
                openModal(key);
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (okBtn) okBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}
