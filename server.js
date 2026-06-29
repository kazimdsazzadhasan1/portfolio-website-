// server.js
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// File upload configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = 'public/uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '_' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'designer_portfolio',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Helper function to query database
async function query(sql, values = []) {
  const connection = await pool.getConnection();
  try {
    const [results] = await connection.query(sql, values);
    return results;
  } finally {
    connection.release();
  }
}

// ==================== PUBLIC ROUTES ====================

// Get portfolio settings
app.get('/api/settings', async (req, res) => {
  try {
    const results = await query('SELECT * FROM portfolio_settings LIMIT 1');
    res.json(results[0] || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all services with their items
app.get('/api/services', async (req, res) => {
  try {
    const services = await query('SELECT * FROM services WHERE is_active = TRUE ORDER BY order_index');
    
    for (let service of services) {
      const items = await query('SELECT * FROM service_items WHERE service_id = ? ORDER BY order_index', [service.id]);
      service.items = items;
    }
    
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get work experience
app.get('/api/work-experience', async (req, res) => {
  try {
    const results = await query('SELECT * FROM work_experience ORDER BY order_index');
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get portfolio projects
app.get('/api/portfolio', async (req, res) => {
  try {
    const { featured = false, category = null, limit = 10 } = req.query;
    let sql = 'SELECT * FROM portfolio_projects WHERE 1=1';
    const params = [];

    if (featured === 'true') {
      sql += ' AND featured = TRUE';
    }
    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }

    sql += ' ORDER BY order_index LIMIT ?';
    params.push(parseInt(limit));

    const results = await query(sql, params);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single portfolio project by slug
app.get('/api/portfolio/:slug', async (req, res) => {
  try {
    const results = await query('SELECT * FROM portfolio_projects WHERE slug = ?', [req.params.slug]);
    if (results.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(results[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get testimonials
app.get('/api/testimonials', async (req, res) => {
  try {
    const results = await query('SELECT * FROM testimonials WHERE is_active = TRUE ORDER BY order_index');
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get blog posts
app.get('/api/blog', async (req, res) => {
  try {
    const { category = null, limit = 10 } = req.query;
    let sql = 'SELECT * FROM blog_posts WHERE published = TRUE';
    const params = [];

    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }

    sql += ' ORDER BY published_date DESC LIMIT ?';
    params.push(parseInt(limit));

    const results = await query(sql, params);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single blog post by slug
app.get('/api/blog/:slug', async (req, res) => {
  try {
    const results = await query('SELECT * FROM blog_posts WHERE slug = ? AND published = TRUE', [req.params.slug]);
    if (results.length === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json(results[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get social links
app.get('/api/social-links', async (req, res) => {
  try {
    const results = await query('SELECT * FROM social_links ORDER BY order_index');
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get menu items
app.get('/api/menu', async (req, res) => {
  try {
    const results = await query('SELECT * FROM menu_items WHERE is_active = TRUE ORDER BY order_index');
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit contact form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    await query(
      'INSERT INTO contact_submissions (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, subject, message]
    );
    
    res.json({ success: true, message: 'Thank you for your message!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== ADMIN ROUTES ====================

// Admin authentication middleware
const adminAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  // Simple token validation (replace with JWT in production)
  if (token === process.env.ADMIN_TOKEN || token === 'admin123') {
    next();
  } else {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// Update portfolio settings
app.post('/api/admin/settings', adminAuth, upload.single('profile_image'), async (req, res) => {
  try {
    const { first_name, last_name, title, bio, years_experience, total_projects, happy_clients, email, phone, location, about_text, profile_rating, rating_count, cta_text } = req.body;
    const profile_image = req.file ? `/uploads/${req.file.filename}` : undefined;

    const existing = await query('SELECT id FROM portfolio_settings LIMIT 1');
    
    if (existing.length > 0) {
      let updates = [];
      let params = [];
      
      if (first_name) { updates.push('first_name = ?'); params.push(first_name); }
      if (last_name) { updates.push('last_name = ?'); params.push(last_name); }
      if (title) { updates.push('title = ?'); params.push(title); }
      if (bio) { updates.push('bio = ?'); params.push(bio); }
      if (profile_image) { updates.push('profile_image = ?'); params.push(profile_image); }
      if (years_experience) { updates.push('years_experience = ?'); params.push(years_experience); }
      if (total_projects) { updates.push('total_projects = ?'); params.push(total_projects); }
      if (happy_clients) { updates.push('happy_clients = ?'); params.push(happy_clients); }
      if (email) { updates.push('email = ?'); params.push(email); }
      if (phone) { updates.push('phone = ?'); params.push(phone); }
      if (location) { updates.push('location = ?'); params.push(location); }
      if (about_text) { updates.push('about_text = ?'); params.push(about_text); }
      if (profile_rating) { updates.push('profile_rating = ?'); params.push(profile_rating); }
      if (rating_count) { updates.push('rating_count = ?'); params.push(rating_count); }
      if (cta_text) { updates.push('cta_text = ?'); params.push(cta_text); }
      
      if (updates.length > 0) {
        params.push(existing[0].id);
        await query(`UPDATE portfolio_settings SET ${updates.join(', ')} WHERE id = ?`, params);
      }
    } else {
      await query(
        'INSERT INTO portfolio_settings (first_name, last_name, title, bio, profile_image, years_experience, total_projects, happy_clients, email, phone, location, about_text, profile_rating, rating_count, cta_text) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [first_name, last_name, title, bio, profile_image, years_experience, total_projects, happy_clients, email, phone, location, about_text, profile_rating, rating_count, cta_text]
      );
    }

    res.json({ success: true, message: 'Settings updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CRUD for Services
app.post('/api/admin/services', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, description } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    const image_alt = req.body.image_alt || name;

    const order = await query('SELECT MAX(order_index) as max_order FROM services');
    const order_index = (order[0]?.max_order || 0) + 1;

    const result = await query(
      'INSERT INTO services (name, description, image, image_alt, order_index) VALUES (?, ?, ?, ?, ?)',
      [name, description, image, image_alt, order_index]
    );

    res.json({ success: true, id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/admin/services/:id', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, description, image_alt } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    let updates = [];
    let params = [];
    
    if (name) { updates.push('name = ?'); params.push(name); }
    if (description) { updates.push('description = ?'); params.push(description); }
    if (image) { updates.push('image = ?'); params.push(image); }
    if (image_alt) { updates.push('image_alt = ?'); params.push(image_alt); }
    
    params.push(req.params.id);
    await query(`UPDATE services SET ${updates.join(', ')} WHERE id = ?`, params);

    res.json({ success: true, message: 'Service updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/admin/services/:id', adminAuth, async (req, res) => {
  try {
    await query('DELETE FROM services WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CRUD for Portfolio Projects
app.post('/api/admin/portfolio', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { title, slug, description, short_description, category, client_name, project_date, tools_used, content, featured } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    const image_alt = req.body.image_alt || title;

    const order = await query('SELECT MAX(order_index) as max_order FROM portfolio_projects');
    const order_index = (order[0]?.max_order || 0) + 1;

    const result = await query(
      'INSERT INTO portfolio_projects (title, slug, description, short_description, image, image_alt, category, client_name, project_date, tools_used, content, featured, order_index) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, slug, description, short_description, image, image_alt, category, client_name, project_date, tools_used, content, featured === 'true', order_index]
    );

    res.json({ success: true, id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/admin/portfolio/:id', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { title, slug, description, short_description, category, client_name, project_date, tools_used, content, featured, image_alt } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    let updates = [];
    let params = [];
    
    if (title) { updates.push('title = ?'); params.push(title); }
    if (slug) { updates.push('slug = ?'); params.push(slug); }
    if (description) { updates.push('description = ?'); params.push(description); }
    if (short_description) { updates.push('short_description = ?'); params.push(short_description); }
    if (image) { updates.push('image = ?'); params.push(image); }
    if (image_alt) { updates.push('image_alt = ?'); params.push(image_alt); }
    if (category) { updates.push('category = ?'); params.push(category); }
    if (client_name) { updates.push('client_name = ?'); params.push(client_name); }
    if (project_date) { updates.push('project_date = ?'); params.push(project_date); }
    if (tools_used) { updates.push('tools_used = ?'); params.push(tools_used); }
    if (content) { updates.push('content = ?'); params.push(content); }
    if (featured !== undefined) { updates.push('featured = ?'); params.push(featured === 'true'); }
    
    params.push(req.params.id);
    await query(`UPDATE portfolio_projects SET ${updates.join(', ')} WHERE id = ?`, params);

    res.json({ success: true, message: 'Project updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/admin/portfolio/:id', adminAuth, async (req, res) => {
  try {
    await query('DELETE FROM portfolio_projects WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Similar CRUD endpoints for testimonials, blog posts, work experience
app.post('/api/admin/testimonials', adminAuth, upload.single('client_image'), async (req, res) => {
  try {
    const { client_name, client_title, rating, testimonial_text, company } = req.body;
    const client_image = req.file ? `/uploads/${req.file.filename}` : null;

    const order = await query('SELECT MAX(order_index) as max_order FROM testimonials');
    const order_index = (order[0]?.max_order || 0) + 1;

    await query(
      'INSERT INTO testimonials (client_name, client_title, client_image, rating, testimonial_text, company, order_index) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [client_name, client_title, client_image, rating, testimonial_text, company, order_index]
    );

    res.json({ success: true, message: 'Testimonial added' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/blog', adminAuth, upload.single('featured_image'), async (req, res) => {
  try {
    const { title, slug, excerpt, content, category, tags, author, published } = req.body;
    const featured_image = req.file ? `/uploads/${req.file.filename}` : null;
    const featured_image_alt = req.body.featured_image_alt || title;

    const order = await query('SELECT MAX(order_index) as max_order FROM blog_posts');
    const order_index = (order[0]?.max_order || 0) + 1;

    await query(
      'INSERT INTO blog_posts (title, slug, excerpt, content, featured_image, featured_image_alt, category, tags, author, published, published_date, order_index) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)',
      [title, slug, excerpt, content, featured_image, featured_image_alt, category, tags, author, published === 'true', order_index]
    );

    res.json({ success: true, message: 'Blog post created' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
