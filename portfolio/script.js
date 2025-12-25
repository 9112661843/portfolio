// Load portfolio data and populate the page
function loadPortfolioData() {
    // Hero Section
    document.getElementById('hero-name').textContent = portfolioData.personal.name;
    document.getElementById('hero-title').textContent = portfolioData.personal.title;
    document.getElementById('hero-description').textContent = portfolioData.personal.description;

    // About Section
    document.getElementById('about-p1').textContent = portfolioData.about.paragraph1;
    document.getElementById('about-p2').textContent = portfolioData.about.paragraph2;
    
    const statsContainer = document.getElementById('about-stats');
    statsContainer.innerHTML = portfolioData.about.stats.map(stat => `
        <div class="stat">
            <h3>${stat.number}</h3>
            <p>${stat.label}</p>
        </div>
    `).join('');

    // Skills Section
    const skillsContainer = document.getElementById('skills-grid');
    skillsContainer.innerHTML = portfolioData.skills.map(skill => `
        <div class="skill-card">
            <div class="skill-icon">
                <i class="${skill.icon}"></i>
            </div>
            <h3>${skill.name}</h3>
            <div class="skill-bar">
                <div class="skill-progress" data-width="${skill.level}"></div>
            </div>
        </div>
    `).join('');

    // Projects Section
    const projectsContainer = document.getElementById('projects-grid');
    projectsContainer.innerHTML = portfolioData.projects.map(project => `
        <div class="project-card">
            <div class="project-image">
                <div class="project-overlay">
                    <a href="${project.liveUrl}" class="project-link" target="_blank"><i class="fas fa-external-link-alt"></i></a>
                    <a href="${project.githubUrl}" class="project-link" target="_blank"><i class="fab fa-github"></i></a>
                </div>
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');

    // Contact Section
    document.getElementById('contact-email').textContent = portfolioData.personal.email;
    document.getElementById('contact-phone').textContent = portfolioData.personal.phone;
    document.getElementById('contact-location').textContent = portfolioData.personal.location;

    // Social Links
    const socialContainer = document.getElementById('social-links');
    const socialIcons = {
        github: 'fab fa-github',
        linkedin: 'fab fa-linkedin',
        twitter: 'fab fa-twitter',
        instagram: 'fab fa-instagram'
    };
    
    socialContainer.innerHTML = Object.entries(portfolioData.social)
        .filter(([key, url]) => url !== '#')
        .map(([key, url]) => `
            <a href="${url}" class="social-link" target="_blank">
                <i class="${socialIcons[key]}"></i>
            </a>
        `).join('');
}

// Initialize portfolio when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadPortfolioData();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Scroll-triggered animations for sections
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

// Observe all sections except hero (which is always visible)
document.querySelectorAll('section:not(#home)').forEach(section => {
    sectionObserver.observe(section);
});

// Animate skill bars when in viewport
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.skill-progress');
            if (progressBar) {
                const width = progressBar.getAttribute('data-width');
                setTimeout(() => {
                    progressBar.style.width = width + '%';
                }, 200);
            }
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe skill cards after they're loaded
setTimeout(() => {
    document.querySelectorAll('.skill-card').forEach(card => {
        skillObserver.observe(card);
    });
}, 100);

// Animate stats counter
const animateCounter = (element, target, duration = 2000) => {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            const num = Math.floor(current);
            element.textContent = num + (target.toString().includes('+') ? '+' : '');
        }
    }, 16);
};

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const statNumber = entry.target.querySelector('h3');
            if (statNumber) {
                const text = statNumber.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (!isNaN(number)) {
                    statNumber.textContent = '0';
                    animateCounter(statNumber, number, 2000);
                    if (text.includes('+')) {
                        setTimeout(() => {
                            statNumber.textContent = number + '+';
                        }, 2000);
                    }
                }
            }
        }
    });
}, { threshold: 0.5 });

// Observe stats after they're loaded
setTimeout(() => {
    document.querySelectorAll('.stat').forEach(stat => {
        statsObserver.observe(stat);
    });
}, 100);

// Form submission - Using Formspree (Free & Easy)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Get form values
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('user_name'),
            email: formData.get('user_email'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            _replyto: formData.get('user_email')
        };
        
        // Update button state
        submitBtn.textContent = 'Sending...';
        submitBtn.style.opacity = '0.7';
        submitBtn.disabled = true;
        
        try {
            // Using Formspree - Form ID: xnjaelkb
            const response = await fetch('https://formspree.io/f/xnjaelkb', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                submitBtn.textContent = '✓ Sent!';
                submitBtn.style.background = '#10b981';
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            } else {
                throw new Error('Failed to send');
            }
        } catch (error) {
            // Fallback to mailto if Formspree not configured
            const name = data.name;
            const email = data.email;
            const subject = encodeURIComponent(data.subject);
            const message = encodeURIComponent(data.message);
            const mailtoLink = `mailto:adityasona572@gmail.com?subject=${subject}&body=From: ${name} (${email})%0D%0A%0D%0A${message}`;
            
            window.location.href = mailtoLink;
            
            submitBtn.textContent = '✓ Opening Email...';
            submitBtn.style.background = '#10b981';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.opacity = '1';
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 2000);
        }
    });
}

// Active nav link on scroll with smooth highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// Add mouse move parallax effect to hero image
const heroImage = document.querySelector('.image-placeholder');
if (heroImage) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        heroImage.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    // Reset on mouse leave
    heroImage.addEventListener('mouseleave', () => {
        heroImage.style.transform = 'translate(0, 0)';
    });
}

// Add typing effect to name (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing effect on load (optional - can be enabled)
// setTimeout(() => {
//     const nameElement = document.getElementById('hero-name');
//     if (nameElement) {
//         const name = nameElement.textContent;
//         typeWriter(nameElement, name, 100);
//     }
// }, 500);

