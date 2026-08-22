/**
 * ============================================================================
 * Shubh Gupta - Portfolio Interactive JavaScript
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Particle Background Canvas
    initAmbientParticles();

    // 2. Initialize Typewriter Effect
    initTypewriter();

    // 3. Theme Toggle (Dark / Light Mode)
    initThemeToggle();

    // 4. Mobile Navigation Menu
    initMobileNav();

    // 5. ScrollSpy & Active Navigation Highlighting
    initScrollSpy();

    // 6. Skill Filter Tabs
    initSkillFilters();

    // 7. Back to Top Button
    initBackToTop();

    // 8. Contact Form Handling & Toast Notifications
    initContactForm();

    // 9. Current Year in Footer
    const yearElem = document.getElementById('current-year');
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear();
    }
});

/**
 * 1. Ambient Particle Background
 */
function initAmbientParticles() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.8;
            this.speedX = (Math.random() - 0.5) * 0.45;
            this.speedY = (Math.random() - 0.5) * 0.45;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw(isLight) {
            ctx.fillStyle = isLight
                ? `rgba(37, 99, 235, ${this.opacity * 0.4})`
                : `rgba(56, 189, 248, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 65);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 110) {
                    const alpha = (1 - dist / 110) * (isLight ? 0.08 : 0.15);
                    ctx.strokeStyle = isLight
                        ? `rgba(37, 99, 235, ${alpha})`
                        : `rgba(56, 189, 248, ${alpha})`;
                    ctx.lineWidth = 0.7;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
            particles[i].update();
            particles[i].draw(isLight);
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/**
 * 2. Typewriter Effect
 */
function initTypewriter() {
    const typingElem = document.getElementById('typing-text');
    if (!typingElem) return;

    const phrases = [
        "AI & Machine Learning Enthusiast",
        "Data Engineering Aspirant",
        "Python & SQL Developer",
        "Problem Solver (DSA)",
        "GLA University B.Tech Scholar"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 90;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElem.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            typingElem.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 80;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 450;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/**
 * 3. Theme Toggle (Dark & Light)
 */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    const icon = themeBtn.querySelector('i');
    const savedTheme = localStorage.getItem('shubh_portfolio_theme') || 'dark';

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme, icon);

    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('shubh_portfolio_theme', nextTheme);
        updateThemeIcon(nextTheme, icon);
    });
}

function updateThemeIcon(theme, icon) {
    if (!icon) return;
    icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

/**
 * 4. Mobile Navigation Menu
 */
function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }
}

/**
 * 5. ScrollSpy & Active Navigation Highlighting
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        const scrollPosition = window.pageYOffset + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * 6. Skill Filter Tabs
 */
function initSkillFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const categoryCards = document.querySelectorAll('.skill-category-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            categoryCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });
}

/**
 * 7. Back to Top Button
 */
function initBackToTop() {
    const backBtn = document.getElementById('back-to-top');
    if (!backBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 350) {
            backBtn.classList.add('visible');
        } else {
            backBtn.classList.remove('visible');
        }
    });

    backBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * 8. Project Details Modal
 */
const projectDetailsData = {
    etl: {
        title: "Job Listings Data Pipeline — Deep Dive",
        content: `
            <h4><i class="fa-solid fa-layer-group"></i> Architecture Overview</h4>
            <p>A modular ETL data pipeline developed in Python to automate web scraping from multiple listing portals, clean and validate data points, and persist structured job records into relational databases.</p>
            <h4><i class="fa-solid fa-code-merge"></i> Pipeline Stages</h4>
            <ul>
                <li><strong>Extraction:</strong> Targeted scraping using BeautifulSoup4 and Requests with header rotation and rate limiting.</li>
                <li><strong>Transformation:</strong> Cleaned null fields, standardized date formats, removed deduplicated records via Pandas DataFrame logic.</li>
                <li><strong>Loading:</strong> Normalized schema insertion into MySQL & SQLite with indexed primary/foreign keys.</li>
                <li><strong>Analytics:</strong> Executed SQL queries to compute industry hiring patterns and job demand by geographic region.</li>
            </ul>
        `
    },
    streaming: {
        title: "Smart Energy Streaming Pipeline — System Architecture",
        content: `
            <h4><i class="fa-solid fa-diagram-project"></i> Architectural Design</h4>
            <p>A scalable distributed architecture tailored for real-time telemetry ingestion, anomaly detection, and continuous processing of high-frequency smart energy sensors.</p>
            <h4><i class="fa-solid fa-microchip"></i> System Components</h4>
            <ul>
                <li><strong>Ingestion:</strong> Apache Kafka distributed broker managing sensor event partitions.</li>
                <li><strong>Stream Processing:</strong> Apache Spark Streaming / Apache Flink windowed aggregations calculating rolling wattage peaks and anomalies.</li>
                <li><strong>Storage:</strong> Time-series database sink for metric telemetry storage.</li>
                <li><strong>Workflow Orchestration:</strong> Apache Airflow DAGs for scheduled batch reporting, health checks, and cluster monitoring.</li>
            </ul>
        `
    },
    ml: {
        title: "Machine Learning Lab & Data Analysis Suite",
        content: `
            <h4><i class="fa-solid fa-brain"></i> Project Scope</h4>
            <p>A collection of end-to-end machine learning implementations focusing on exploratory data analysis (EDA), data preprocessing pipelines, and predictive algorithms.</p>
            <h4><i class="fa-solid fa-chart-line"></i> Highlights & Workflow</h4>
            <ul>
                <li><strong>Preprocessing:</strong> Handling missing values, standard scaling (Z-score normalization), and categorical encoding.</li>
                <li><strong>Models:</strong> Linear regression for continuous predictions, Logistic Regression & Classification models with boundary analysis.</li>
                <li><strong>Validation:</strong> Confusion matrix evaluation, ROC-AUC curves, Precision-Recall trade-offs, and RMSE scoring.</li>
            </ul>
        `
    }
};

window.openProjectModal = function(projectId) {
    const modal = document.getElementById('project-modal');
    const titleElem = document.getElementById('modal-title');
    const contentElem = document.getElementById('modal-content');

    if (!modal || !projectDetailsData[projectId]) return;

    titleElem.innerHTML = projectDetailsData[projectId].title;
    contentElem.innerHTML = projectDetailsData[projectId].content;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        window.closeProjectModal();
    }
});

/**
 * 9. Contact Form Simulation & Toast Notification
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message