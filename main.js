// js/main.js

const API_BASE = 'http://localhost:3000/api';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadServices();
    loadWorkExperience();
    loadPortfolio();
    loadTestimonials();
    loadBlog();
    loadSocialLinks();
    setupNavigation();
    setupContactForm();
});

// ==================== NAVIGATION ====================
function setupNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when link clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            updateActiveNav(link);
        });
    });
}

function updateActiveNav(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// ==================== SETTINGS & HERO ====================
async function loadSettings() {
    try {
        const response = await fetch(`${API_BASE}/settings`);
        const data = await response.json();
        
        if (data && data.id) {
            // Update hero section
            document.getElementById('heroBio').textContent = data.bio || 'Designer with passion for creating beautiful digital experiences.';
            document.getElementById('heroRating').textContent = `${data.years_experience || 10} Years`;
            
            if (data.profile_image) {
                document.getElementById('heroProfileImage').src = data.profile_image;
                document.getElementById('heroProfileImage').alt = data.first_name + ' ' + data.last_name;
            }

            // Update why hire section
            document.getElementById('statProjects').textContent = (data.total_projects || 450) + '+';
            document.getElementById('statClients').textContent = (data.happy_clients || 450) + '+';
            document.getElementById('hireDescription').textContent = data.about_text || 'Lorem ipsum dolor sit amet...';

            // Update contact info
            if (data.email) document.getElementById('contactEmail').textContent = data.email;
            if (data.phone) document.getElementById('contactPhone').textContent = data.phone;
            if (data.location) document.getElementById('contactLocation').textContent = data.location;

            // Update page title
            document.title = `${data.first_name} ${data.last_name} | Designer Portfolio`;
        }
    } catch (error) {
        console.error('Error loading settings:', error);
    }
}

// ==================== SERVICES ====================
async function loadServices() {
    try {
        const response = await fetch(`${API_BASE}/services`);
        const services = await response.json();
        
        const grid = document.getElementById('servicesGrid');
        grid.innerHTML = '';

        services.forEach(service => {
            const card = document.createElement('div');
            card.className = 'service-card';
            card.innerHTML = `
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <div class="service-items">
                    ${service.items.map(item => `
                        <div class="service-item">
                            <img src="${item.image}" alt="${item.image_alt}" loading="lazy">
                            <div class="service-item-label">${item.title}</div>
                        </div>
                    `).join('')}
                </div>
            `;
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

// ==================== WORK EXPERIENCE ====================
async function loadWorkExperience() {
    try {
        const response = await fetch(`${API_BASE}/work-experience`);
        const experiences = await response.json();
        
        const timeline = document.getElementById('timelineContainer');
        timeline.innerHTML = '';

        experiences.forEach(exp => {
            const item = document.createElement('div');
            item.className = 'timeline-item';
            item.innerHTML = `
                <div class="timeline-content">
                    <h4>${exp.job_title}</h4>
                    <div class="company">${exp.company_name}</div>
                    <p>${exp.location}</p>
                </div>
            `;
            timeline.appendChild(item);
        });
    } catch (error) {
        console.error('Error loading work experience:', error);
    }
}

// ==================== PORTFOLIO ====================
async function loadPortfolio() {
    try {
        const response = await fetch(`${API_BASE}/portfolio?limit=6`);
        const projects = await response.json();
        
        const grid = document.getElementById('portfolioGrid');
        grid.innerHTML = '';

        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'portfolio-card';
            card.style.cursor = 'pointer';
            card.innerHTML = `
                <img src="${project.image}" alt="${project.image_alt}" loading="lazy">
                <div class="portfolio-card-content">
                    <div class="portfolio-card-category">${project.category}</div>
                    <div class="portfolio-card-title">${project.title}</div>
                    <div class="portfolio-card-desc">${project.short_description}</div>
                </div>
            `;
            card.addEventListener('click', () => {
                window.location.href = `/portfolio/${project.slug}`;
            });
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading portfolio:', error);
    }
}

// ==================== TESTIMONIALS ====================
async function loadTestimonials() {
    try {
        const response = await fetch(`${API_BASE}/testimonials`);
        const testimonials = await response.json();
        
        const grid = document.getElementById('testimonialsGrid');
        grid.innerHTML = '';

        testimonials.forEach(testimonial => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            
            let stars = '';
            for (let i = 0; i < testimonial.rating; i++) {
                stars += '<i class="fas fa-star"></i>';
            }
            
            card.innerHTML = `
                <div class="testimonial-header">
                    <div class="testimonial-avatar">
                        <img src="${testimonial.client_image}" alt="${testimonial.client_name}" loading="lazy">
                    </div>
                    <div class="testimonial-info">
                        <h4>${testimonial.client_name}</h4>
                        <p>${testimonial.client_title}</p>
                    </div>
                </div>
                <div class="testimonial-rating">${stars}</div>
                <div class="testimonial-text">"${testimonial.testimonial_text}"</div>
            `;
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

// ==================== BLOG ====================
async function loadBlog() {
    try {
        const response = await fetch(`${API_BASE}/blog?limit=6`);
        const posts = await response.json();
        
        const grid = document.getElementById('blogGrid');
        grid.innerHTML = '';

        posts.forEach(post => {
            const card = document.createElement('div');
            card.className = 'blog-card';
            card.style.cursor = 'pointer';
            card.innerHTML = `
                <img src="${post.featured_image}" alt="${post.featured_image_alt}" loading="lazy">
                <div class="blog-card-content">
                    <div class="blog-card-category">${post.category}</div>
                    <div class="blog-card-title">${post.title}</div>
                    <div class="blog-card-excerpt">${post.excerpt}</div>
                    <div class="blog-card-meta">${new Date(post.published_date).toLocaleDateString()}</div>
                </div>
            `;
            card.addEventListener('click', () => {
                window.location.href = `/blog/${post.slug}`;
            });
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading blog:', error);
    }
}

// ==================== SOCIAL LINKS ====================
async function loadSocialLinks() {
    try {
        const response = await fetch(`${API_BASE}/social-links`);
        const links = await response.json();
        
        const container = document.getElementById('socialLinks');
        container.innerHTML = '';

        links.forEach(link => {
            const a = document.createElement('a');
            a.href = link.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'social-link';
            a.innerHTML = `<i class="${link.icon_class}"></i>`;
            container.appendChild(a);
        });

        // Add CSS for social links if not already there
        if (!document.getElementById('social-links-styles')) {
            const style = document.createElement('style');
            style.id = 'social-links-styles';
            style.textContent = `
                .social-links {
                    display: flex;
                    gap: 15px;
                }
                .social-link {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 40px;
                    height: 40px;
                    background: rgba(255, 138, 71, 0.2);
                    color: var(--primary-color);
                    border-radius: 50%;
                    text-decoration: none;
                    transition: all 0.3s ease;
                }
                .social-link:hover {
                    background: var(--primary-color);
                    color: white;
                    transform: translateY(-3px);
                }
            `;
            document.head.appendChild(style);
        }
    } catch (error) {
        console.error('Error loading social links:', error);
    }
}

// ==================== CONTACT FORM ====================
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        try {
            const response = await fetch(`${API_BASE}/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            
            if (response.ok) {
                alert('Thank you! Your message has been sent successfully.');
                form.reset();
            } else {
                alert('Error sending message. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Error sending message. Please try again.');
        }
    });
}

// ==================== UTILITY FUNCTIONS ====================

// Smooth scroll for navigation
document.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
