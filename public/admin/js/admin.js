// public/admin/js/admin.js

const API_BASE = 'http://localhost:3000/api';
const ADMIN_TOKEN = localStorage.getItem('adminToken') || 'admin123'; // Change in production

// Check authentication on page load
document.addEventListener('DOMContentLoaded', () => {
    if (!ADMIN_TOKEN) {
        window.location.href = '/admin/login.html';
        return;
    }

    loadAllData();
});

// ==================== SECTION NAVIGATION ====================
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Add active to clicked link
    event.target.closest('.nav-link').classList.add('active');
}

// ==================== SETTINGS ====================
async function saveSettings(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append('first_name', document.getElementById('firstName').value);
    formData.append('last_name', document.getElementById('lastName').value);
    formData.append('title', document.getElementById('title').value);
    formData.append('bio', document.getElementById('bio').value);
    formData.append('about_text', document.getElementById('aboutText').value);
    formData.append('years_experience', document.getElementById('yearsExperience').value);
    formData.append('total_projects', document.getElementById('totalProjects').value);
    formData.append('happy_clients', document.getElementById('happyClients').value);
    formData.append('profile_rating', document.getElementById('profileRating').value);
    formData.append('email', document.getElementById('email').value);
    formData.append('phone', document.getElementById('phone').value);
    formData.append('location', document.getElementById('location').value);

    const profileImage = document.getElementById('profileImage').files[0];
    if (profileImage) {
        formData.append('profile_image', profileImage);
    }

    try {
        const response = await fetch(`${API_BASE}/admin/settings`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            },
            body: formData
        });

        if (response.ok) {
            showAlert('Settings saved successfully!', 'success');
        } else {
            showAlert('Error saving settings', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error saving settings', 'error');
    }
}

async function loadSettings() {
    try {
        const response = await fetch(`${API_BASE}/settings`);
        const data = await response.json();

        if (data && data.id) {
            document.getElementById('firstName').value = data.first_name || '';
            document.getElementById('lastName').value = data.last_name || '';
            document.getElementById('title').value = data.title || '';
            document.getElementById('bio').value = data.bio || '';
            document.getElementById('aboutText').value = data.about_text || '';
            document.getElementById('yearsExperience').value = data.years_experience || 10;
            document.getElementById('totalProjects').value = data.total_projects || 450;
            document.getElementById('happyClients').value = data.happy_clients || 450;
            document.getElementById('profileRating').value = data.profile_rating || 5;
            document.getElementById('email').value = data.email || '';
            document.getElementById('phone').value = data.phone || '';
            document.getElementById('location').value = data.location || '';
        }
    } catch (error) {
        console.error('Error loading settings:', error);
    }
}

// ==================== SERVICES ====================
async function addService(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', document.getElementById('serviceName').value);
    formData.append('description', document.getElementById('serviceDesc').value);
    formData.append('image_alt', document.getElementById('serviceImageAlt').value);

    const file = document.getElementById('serviceImage').files[0];
    if (file) {
        formData.append('image', file);
    }

    try {
        const response = await fetch(`${API_BASE}/admin/services`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            },
            body: formData
        });

        if (response.ok) {
            document.getElementById('serviceForm').reset();
            loadServices();
            showAlert('Service added successfully!', 'success');
        } else {
            showAlert('Error adding service', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error adding service', 'error');
    }
}

async function loadServices() {
    try {
        const response = await fetch(`${API_BASE}/services`);
        const services = await response.json();

        const tbody = document.getElementById('servicesBody');
        tbody.innerHTML = '';

        services.forEach(service => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${service.name}</td>
                <td>${service.description?.substring(0, 50)}...</td>
                <td><img src="${service.image}" alt="${service.image_alt}"></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="editService(${service.id})">Edit</button>
                        <button class="btn btn-small btn-delete" onclick="deleteService(${service.id})">Delete</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

async function deleteService(id) {
    if (!confirm('Are you sure you want to delete this service?')) return;

    try {
        const response = await fetch(`${API_BASE}/admin/services/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            }
        });

        if (response.ok) {
            loadServices();
            showAlert('Service deleted successfully!', 'success');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error deleting service', 'error');
    }
}

// ==================== PORTFOLIO ====================
async function addPortfolioProject(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', document.getElementById('portfolioTitle').value);
    formData.append('slug', document.getElementById('portfolioSlug').value);
    formData.append('short_description', document.getElementById('portfolioShortDesc').value);
    formData.append('description', document.getElementById('portfolioDesc').value);
    formData.append('category', document.getElementById('portfolioCategory').value);
    formData.append('client_name', document.getElementById('portfolioClient').value);

    const file = document.getElementById('portfolioImage').files[0];
    if (file) {
        formData.append('image', file);
    }

    try {
        const response = await fetch(`${API_BASE}/admin/portfolio`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            },
            body: formData
        });

        if (response.ok) {
            document.getElementById('portfolioForm').reset();
            loadPortfolio();
            showAlert('Portfolio project added successfully!', 'success');
        } else {
            showAlert('Error adding portfolio project', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error adding portfolio project', 'error');
    }
}

async function loadPortfolio() {
    try {
        const response = await fetch(`${API_BASE}/portfolio?limit=100`);
        const projects = await response.json();

        const tbody = document.getElementById('portfolioBody');
        tbody.innerHTML = '';

        projects.forEach(project => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${project.title}</td>
                <td>${project.category}</td>
                <td><img src="${project.image}" alt="${project.image_alt}"></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="editPortfolio(${project.id})">Edit</button>
                        <button class="btn btn-small btn-delete" onclick="deletePortfolio(${project.id})">Delete</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading portfolio:', error);
    }
}

async function deletePortfolio(id) {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
        const response = await fetch(`${API_BASE}/admin/portfolio/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            }
        });

        if (response.ok) {
            loadPortfolio();
            showAlert('Project deleted successfully!', 'success');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error deleting project', 'error');
    }
}

// ==================== TESTIMONIALS ====================
async function addTestimonial(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append('client_name', document.getElementById('clientName').value);
    formData.append('client_title', document.getElementById('clientTitle').value);
    formData.append('testimonial_text', document.getElementById('testimonialText').value);
    formData.append('rating', document.getElementById('testimonialRating').value);
    formData.append('company', document.getElementById('testimonialCompany').value);

    const file = document.getElementById('clientImage').files[0];
    if (file) {
        formData.append('client_image', file);
    }

    try {
        const response = await fetch(`${API_BASE}/admin/testimonials`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            },
            body: formData
        });

        if (response.ok) {
            document.getElementById('testimonialForm').reset();
            loadTestimonials();
            showAlert('Testimonial added successfully!', 'success');
        } else {
            showAlert('Error adding testimonial', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error adding testimonial', 'error');
    }
}

async function loadTestimonials() {
    try {
        const response = await fetch(`${API_BASE}/testimonials`);
        const testimonials = await response.json();

        const tbody = document.getElementById('testimonialsBody');
        tbody.innerHTML = '';

        testimonials.forEach(testimonial => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${testimonial.client_name}</td>
                <td>${testimonial.client_title}</td>
                <td>${'★'.repeat(testimonial.rating)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="editTestimonial(${testimonial.id})">Edit</button>
                        <button class="btn btn-small btn-delete" onclick="deleteTestimonial(${testimonial.id})">Delete</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

async function deleteTestimonial(id) {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;

    try {
        const response = await fetch(`${API_BASE}/admin/testimonials/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            }
        });

        if (response.ok) {
            loadTestimonials();
            showAlert('Testimonial deleted successfully!', 'success');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error deleting testimonial', 'error');
    }
}

// ==================== BLOG ====================
async function addBlogPost(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', document.getElementById('blogTitle').value);
    formData.append('slug', document.getElementById('blogSlug').value);
    formData.append('excerpt', document.getElementById('blogExcerpt').value);
    formData.append('content', document.getElementById('blogContent').value);
    formData.append('category', document.getElementById('blogCategory').value);
    formData.append('tags', document.getElementById('blogTags').value);
    formData.append('author', 'Admin');
    formData.append('published', 'true');

    const file = document.getElementById('blogImage').files[0];
    if (file) {
        formData.append('featured_image', file);
    }

    try {
        const response = await fetch(`${API_BASE}/admin/blog`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            },
            body: formData
        });

        if (response.ok) {
            document.getElementById('blogForm').reset();
            loadBlog();
            showAlert('Blog post added successfully!', 'success');
        } else {
            showAlert('Error adding blog post', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error adding blog post', 'error');
    }
}

async function loadBlog() {
    try {
        const response = await fetch(`${API_BASE}/blog?limit=100`);
        const posts = await response.json();

        const tbody = document.getElementById('blogBody');
        tbody.innerHTML = '';

        posts.forEach(post => {
            const row = document.createElement('tr');
            const date = new Date(post.published_date).toLocaleDateString();
            row.innerHTML = `
                <td>${post.title}</td>
                <td>${post.category}</td>
                <td>${date}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="editBlog(${post.id})">Edit</button>
                        <button class="btn btn-small btn-delete" onclick="deleteBlog(${post.id})">Delete</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading blog posts:', error);
    }
}

async function deleteBlog(id) {
    if (!confirm('Are you sure you want to delete this blog post?')) return;

    try {
        const response = await fetch(`${API_BASE}/admin/blog/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            }
        });

        if (response.ok) {
            loadBlog();
            showAlert('Blog post deleted successfully!', 'success');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error deleting blog post', 'error');
    }
}

// ==================== CONTACT MESSAGES ====================
async function loadContact() {
    try {
        const response = await fetch(`${API_BASE}/admin/contact`, {
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            }
        });
        const messages = await response.json();

        const tbody = document.getElementById('contactBody');
        tbody.innerHTML = '';

        messages.forEach(msg => {
            const row = document.createElement('tr');
            const date = new Date(msg.submitted_at).toLocaleDateString();
            row.innerHTML = `
                <td>${msg.name}</td>
                <td>${msg.email}</td>
                <td>${msg.subject}</td>
                <td>${date}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="viewMessage(${msg.id})">View</button>
                        <button class="btn btn-small btn-delete" onclick="deleteMessage(${msg.id})">Delete</button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading contact messages:', error);
    }
}

async function deleteMessage(id) {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
        const response = await fetch(`${API_BASE}/admin/contact/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${ADMIN_TOKEN}`
            }
        });

        if (response.ok) {
            loadContact();
            showAlert('Message deleted successfully!', 'success');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error deleting message', 'error');
    }
}

// ==================== UTILITY FUNCTIONS ====================
async function loadAllData() {
    loadSettings();
    loadServices();
    loadPortfolio();
    loadTestimonials();
    loadBlog();
    loadContact();
}

function showAlert(message, type) {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    const mainContent = document.querySelector('.main-content');
    mainContent.insertBefore(alert, mainContent.firstChild);

    setTimeout(() => {
        alert.remove();
    }, 3000);
}

function logout() {
    localStorage.removeItem('adminToken');
    window.location.href = '/admin/login.html';
}
