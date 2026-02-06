document.addEventListener('DOMContentLoaded', () => {
    // 1. Render Content
    renderProfile();
    renderProjects();
    renderSkills();
    renderContact();

    // 2. Initialize Intersection Observer for Fade-ins
    initObserver();

    // 3. Initialize Parallax Effect
    initParallax();

    // 4. UI Logic (Mobile Menu & Scroll)
    initUI();
});

function initUI() {
    // Header Scroll Effect
    const header = document.querySelector('.glass-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const toggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

function renderProfile() {
    const profile = window.portfolioData.profile;

    // Update Document Title
    document.title = `${profile.name} | ${profile.title}`;

    // Update Hero
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');

    if (heroTitle) heroTitle.innerHTML = `${profile.title} <br><span class="highlight">${profile.tagline.replace('3 Years', '3+ Years')}</span>`;
    if (heroSubtitle) heroSubtitle.textContent = profile.description;
}

function renderProjects() {
    const grid = document.getElementById('project-grid');
    const projects = window.portfolioData.projects;

    grid.innerHTML = ''; // Clear existing

    projects.forEach((proj, index) => {
        const card = document.createElement('article');
        card.className = 'floating-card glass-panel fade-in-up';
        card.style.animationDelay = `${index * 100}ms`;

        card.innerHTML = `
            <div class="card-content">
                <span class="category">${proj.category}</span>
                <h3>${proj.title}</h3>
                <p>${proj.description}</p>
                <div class="tags">
                    ${proj.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function renderSkills() {
    const grid = document.getElementById('skills-grid');
    const skills = window.portfolioData.skills;

    grid.innerHTML = ''; // Clear existing

    skills.forEach((skillGroup, index) => {
        const group = document.createElement('div');
        group.className = 'skill-group glass-panel fade-in-up';
        group.style.animationDelay = `${index * 150}ms`;

        group.innerHTML = `
            <h3>${skillGroup.category}</h3>
            <ul>
                ${skillGroup.items.map(item => `<li>${item}</li>`).join('')}
            </ul>
        `;
        grid.appendChild(group);
    });
}

function renderContact() {
    const contactSection = document.getElementById('contact-info');
    const contact = window.portfolioData.profile.contact;

    if (!contactSection || !contact) return;

    contactSection.innerHTML = `
        <div class="contact-card glass-panel fade-in-up">
            <h3>Get In Touch</h3>
            <p><strong>Email:</strong> <a href="mailto:${contact.email}">${contact.email}</a></p>
            <p><strong>Phone:</strong> ${contact.phone}</p>
            <p><strong>Location:</strong> ${contact.location}</p>
            <div class="social-links" style="margin-top: 20px; display: flex; gap: 15px; flex-wrap: wrap;">
                <a href="${contact.linkedin}" target="_blank" rel="noopener noreferrer" class="social-link" style="display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: rgba(0, 119, 181, 0.1); border: 1px solid rgba(0, 119, 181, 0.3); border-radius: 8px; text-decoration: none; color: #0077b5; transition: all 0.3s ease;">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    LinkedIn
                </a>
                <a href="${contact.github}" target="_blank" rel="noopener noreferrer" class="social-link" style="display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: rgba(51, 51, 51, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 8px; text-decoration: none; color: #fff; transition: all 0.3s ease;">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    GitHub
                </a>
            </div>
        </div>
    `;
}

function initObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

function initParallax() {
    const shapes = document.querySelectorAll('.shape');

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (window.innerWidth / 2 - e.clientX) / speed;
            const yOffset = (window.innerHeight / 2 - e.clientY) / speed;

            shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
}
