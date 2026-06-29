# Designer Portfolio Website - Full Setup Guide

## 📋 Project Overview

A complete full-stack designer portfolio website built with:
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js with Express.js
- **Database**: MySQL
- **Admin Panel**: Fully customizable content management system

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn package manager

### Step 1: Installation

```bash
# Clone or extract project files
cd designer-portfolio

# Install dependencies
npm install
```

### Step 2: Database Setup

#### Option A: MySQL Command Line
```bash
# Open MySQL
mysql -u root -p

# Run the schema
source database_schema.sql

# Verify database created
SHOW DATABASES;
```

#### Option B: MySQL Workbench
1. Open MySQL Workbench
2. File → Open SQL Script
3. Select `database_schema.sql`
4. Execute the script

### Step 3: Environment Configuration

```bash
# Copy example file
cp .env.example .env

# Edit .env with your settings
nano .env  # or use your editor
```

**Configure these values:**
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=designer_portfolio
ADMIN_TOKEN=your_secure_token_here
PORT=3000
```

### Step 4: Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

**Expected output:**
```
Server running on http://localhost:3000
```

### Step 5: Access the Website

- **Frontend**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## 📁 Project Structure

```
designer-portfolio/
├── public/
│   ├── index.html              # Main website
│   ├── css/
│   │   └── styles.css          # All styling
│   ├── js/
│   │   └── main.js             # Frontend logic
│   ├── admin/
│   │   ├── index.html          # Admin dashboard
│   │   └── js/
│   │       └── admin.js        # Admin functionality
│   └── uploads/                # User-uploaded images
├── server.js                   # Backend server
├── package.json                # Dependencies
├── .env                        # Configuration (create from .env.example)
├── .env.example                # Example config
└── database_schema.sql         # MySQL schema
```

## 🎨 Customization Guide

### 1. Update Basic Info
Go to Admin Panel → Settings:
- Name and title
- Bio and about text
- Contact information
- Years of experience
- Statistics (projects, clients)
- Profile image
- Rating

### 2. Add Services
Admin Panel → Services:
- Service name and description
- Upload service thumbnail
- Add alt text for accessibility

### 3. Add Portfolio Projects
Admin Panel → Portfolio:
- Project title and slug
- Category (e.g., "UI Design", "Web Design")
- Description and short description
- Featured image
- Client name

**Slug format:** Convert title to URL-friendly format
- "Lirante Food App" → "lirante-food-app"
- Remove special characters
- Use lowercase and hyphens

### 4. Add Work Experience
Admin Panel → Experience:
- Company name and location
- Job title
- Dates (optional)
- Description

### 5. Add Testimonials
Admin Panel → Testimonials:
- Client name and title
- Testimonial text
- Rating (1-5 stars)
- Client photo

### 6. Create Blog Posts
Admin Panel → Blog:
- Post title and slug
- Category (e.g., "UX Design", "Product Design")
- Excerpt (short preview)
- Full content (supports HTML)
- Featured image
- Tags

### 7. Update Colors & Styling
Edit `public/css/styles.css`:

```css
:root {
    --primary-color: #FF8A47;      /* Orange accent */
    --secondary-color: #1a1a1a;    /* Dark background */
    --light-bg: #f8f8f8;           /* Light background */
    --dark-bg: #1a1a1a;            /* Dark background */
}
```

## 🔐 Security Best Practices

### 1. Change Admin Token
**Production:** Use a strong, random token

```bash
# Generate secure token
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Update `.env`:
```
ADMIN_TOKEN=your_generated_secure_token
```

### 2. Database Security
```sql
-- Create dedicated user (not root)
CREATE USER 'portfolio_user'@'localhost' IDENTIFIED BY 'strong_password_here';
GRANT ALL PRIVILEGES ON designer_portfolio.* TO 'portfolio_user'@'localhost';
FLUSH PRIVILEGES;
```

Update `.env`:
```
DB_USER=portfolio_user
DB_PASSWORD=strong_password_here
```

### 3. Upload File Limits
Edit `server.js` - multer configuration:
```javascript
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});
```

### 4. CORS Security
For production, update `server.js`:
```javascript
app.use(cors({
    origin: 'https://yourdomain.com',
    credentials: true
}));
```

## 📤 Deployment

### Option 1: Heroku

```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create your-app-name

# Add MySQL database (ClearDB)
heroku addons:create cleardb:ignite

# Set environment variables
heroku config:set ADMIN_TOKEN=your_token
heroku config:set DB_NAME=designer_portfolio

# Deploy
git push heroku main
```

### Option 2: DigitalOcean/AWS/VPS

```bash
# 1. Install Node.js and MySQL on server
sudo apt update
sudo apt install nodejs npm mysql-server

# 2. Clone repository
git clone your-repo-url
cd designer-portfolio

# 3. Install dependencies
npm install

# 4. Setup database
mysql -u root -p < database_schema.sql

# 5. Configure .env
nano .env

# 6. Use PM2 for process management
npm install -g pm2
pm2 start server.js --name "portfolio"
pm2 startup
pm2 save

# 7. Setup Nginx as reverse proxy
# Create /etc/nginx/sites-available/portfolio
server {
    server_name yourdomain.com;
    location / {
        proxy_pass http://localhost:3000;
    }
}

# 8. Enable SSL with Let's Encrypt
sudo certbot certonly --standalone -d yourdomain.com
```

### Option 3: Docker (Advanced)

Create `Dockerfile`:
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t portfolio .
docker run -p 3000:3000 -e DB_HOST=mysql portfolio
```

## 🔌 API Reference

### Public Endpoints

**Get Settings**
```
GET /api/settings
Response: { first_name, last_name, title, bio, years_experience, ... }
```

**Get Services**
```
GET /api/services
Response: [{ id, name, description, image, items: [...] }]
```

**Get Portfolio Projects**
```
GET /api/portfolio?featured=false&category=UI+Design&limit=10
Response: [{ id, title, image, short_description, ... }]
```

**Get Single Project**
```
GET /api/portfolio/:slug
Response: { id, title, description, content, ... }
```

**Get Testimonials**
```
GET /api/testimonials
Response: [{ client_name, rating, testimonial_text, ... }]
```

**Get Blog Posts**
```
GET /api/blog?category=UX+Design&limit=10
Response: [{ title, excerpt, featured_image, ... }]
```

**Submit Contact Form**
```
POST /api/contact
Body: { name, email, phone, subject, message }
Response: { success: true, message: "..." }
```

### Admin Endpoints (Require Authorization)

All admin endpoints require:
```
Authorization: Bearer YOUR_ADMIN_TOKEN
```

**Update Settings**
```
POST /api/admin/settings
FormData: { first_name, last_name, profile_image, ... }
```

**Create Service**
```
POST /api/admin/services
FormData: { name, description, image }
```

**Update Service**
```
PUT /api/admin/services/:id
FormData: { name, description, image }
```

**Delete Service**
```
DELETE /api/admin/services/:id
```

Similar endpoints exist for portfolio, testimonials, and blog posts.

## 🐛 Troubleshooting

### Problem: "Cannot connect to MySQL"
```bash
# Check MySQL is running
sudo systemctl status mysql

# Start MySQL if stopped
sudo systemctl start mysql

# Verify credentials in .env
mysql -u root -p -h localhost
```

### Problem: "Admin token invalid"
```bash
# Check ADMIN_TOKEN in .env matches
# Reset in admin.js if needed
const ADMIN_TOKEN = 'your_token_here';
```

### Problem: "Images not uploading"
```bash
# Check uploads directory exists
mkdir -p public/uploads

# Check permissions
chmod 755 public/uploads

# Verify MAX_FILE_SIZE in .env
```

### Problem: "CSS/JS not loading"
```bash
# Hard refresh browser (Ctrl+Shift+R on Windows/Linux, Cmd+Shift+R on Mac)
# Check browser console for 404 errors
# Verify files exist in public/ directory
```

### Problem: "CORS errors"
```javascript
// In server.js, update CORS configuration
app.use(cors({
    origin: '*', // For development only
    methods: 'GET,POST,PUT,DELETE',
    allowedHeaders: 'Content-Type,Authorization'
}));
```

## 📊 Database Schema Reference

### portfolio_settings
Stores portfolio owner information and global settings.

### services
Portfolio services with nested service_items.

### portfolio_projects
Complete portfolio case studies and projects.

### blog_posts
Blog articles and case study articles.

### testimonials
Client testimonials and reviews.

### work_experience
Employment history and timeline.

### contact_submissions
Contact form submissions.

### social_links
Social media profile links.

## ✨ Features

✅ Fully responsive design (mobile, tablet, desktop)
✅ Modern UI matching Figma design exactly
✅ Complete admin panel for content management
✅ Image upload and optimization
✅ Contact form with email validation
✅ SEO-friendly URLs and structure
✅ Fast loading with lazy image loading
✅ Smooth animations and transitions
✅ Dark mode ready
✅ Multi-language ready (requires translation)

## 🚀 Performance Tips

### 1. Image Optimization
```bash
# Install ImageMagick
sudo apt install imagemagick

# Optimize uploaded images
convert image.jpg -quality 85 image-optimized.jpg
```

### 2. Enable Caching
Add to server.js:
```javascript
app.use((req, res, next) => {
    res.set('Cache-Control', 'public, max-age=3600');
    next();
});
```

### 3. Database Indexing
Already included in schema.sql for:
- portfolio_projects (featured, category)
- blog_posts (published, category)
- testimonials (active)
- services (active)

### 4. CDN for Static Files
Update public URLs in production:
```javascript
const CDN_URL = 'https://cdn.yourdomain.com';
```

## 📞 Support & Maintenance

### Regular Maintenance
- Backup database weekly: `mysqldump -u root designer_portfolio > backup.sql`
- Check server logs for errors
- Monitor disk space for uploads
- Update Node.js packages: `npm update`

### Monitoring
```bash
# Monitor server
pm2 monit

# View logs
pm2 logs portfolio

# Restart server
pm2 restart portfolio
```

## 📝 Next Steps

1. ✅ Setup server and database
2. ✅ Configure .env file
3. ✅ Add your portfolio content via admin panel
4. ✅ Customize colors and branding
5. ✅ Deploy to production
6. ✅ Setup SSL certificate
7. ✅ Configure custom domain
8. ✅ Monitor and maintain

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**License**: MIT
