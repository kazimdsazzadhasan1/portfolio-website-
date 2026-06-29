# ⚡ Quick Start Guide (5 Minutes)

## Step 1: Install Dependencies (1 min)
```bash
npm install
```

## Step 2: Setup Database (1 min)

### Windows/Mac (MySQL installed):
```bash
mysql -u root -p < database_schema.sql
mysql -u root -p designer_portfolio < sample-data.sql
```

### Alternative (using MySQL Workbench):
1. Open MySQL Workbench
2. File → Open SQL Script
3. Select `database_schema.sql` → Execute
4. Select `sample-data.sql` → Execute

## Step 3: Configure Environment (1 min)
```bash
# Copy example config
cp .env.example .env

# Edit .env and update:
# DB_PASSWORD=your_password
# ADMIN_TOKEN=admin123 (change in production!)
```

## Step 4: Start Server (1 min)
```bash
npm run dev
```

## Step 5: Access Website (1 min)

- **Website**: http://localhost:3000
- **Admin**: http://localhost:3000/admin
- **Admin Token**: `admin123`

---

## 🎯 First Things to Customize

### 1. Update Your Info
1. Go to http://localhost:3000/admin
2. Enter token: `admin123`
3. Click "Settings" → Update your name, bio, contact info
4. Click "Save Settings"

### 2. Add a Service
1. Click "Services"
2. Fill in service name and description
3. Upload an image (optional)
4. Click "Add Service"

### 3. Add Portfolio Project
1. Click "Portfolio"
2. Fill in project details:
   - Title: "My Project"
   - Slug: "my-project" (lowercase, hyphens only)
   - Category: "UI Design"
   - Description
3. Upload image
4. Click "Add Project"

### 4. Add Testimonial
1. Click "Testimonials"
2. Enter client name and testimonial text
3. Set rating (1-5 stars)
4. Upload client photo (optional)
5. Click "Add Testimonial"

### 5. Write Blog Post
1. Click "Blog"
2. Enter post details
3. Write content (supports HTML)
4. Upload featured image
5. Click "Add Blog Post"

---

## 🎨 Change Colors

Edit `public/css/styles.css`:

```css
:root {
    --primary-color: #FF8A47;    /* Change this to your color */
    --secondary-color: #1a1a1a;  /* Dark background color */
    --light-bg: #f8f8f8;         /* Light background */
}
```

**Popular colors to try:**
- Blue: `#3498db`
- Green: `#27ae60`
- Purple: `#9b59b6`
- Red: `#e74c3c`
- Teal: `#1abc9c`

---

## 🔑 Important Passwords & Tokens

### Default Admin Token
```
admin123
```

**⚠️ CHANGE IN PRODUCTION:**
Edit `.env`:
```
ADMIN_TOKEN=your_new_secure_token_here
```

### Database Password
Change in `.env`:
```
DB_PASSWORD=your_strong_password_here
```

---

## 📱 Test Responsive Design

In browser:
- Press `F12` (DevTools)
- Press `Ctrl+Shift+M` (Responsive mode)
- Test on different screen sizes

---

## 🐛 Common Issues & Solutions

### ❌ "Cannot find MySQL"
```bash
# Make sure MySQL is running:
sudo systemctl start mysql
# or on Windows, start MySQL Service

# Test connection:
mysql -u root -p
```

### ❌ "Admin token invalid"
Check your `.env` file matches what you entered in the browser

### ❌ "Images not uploading"
```bash
# Create uploads folder:
mkdir -p public/uploads

# Set permissions:
chmod 755 public/uploads
```

### ❌ "Blank page or 404 errors"
- Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Check browser console for errors (F12)
- Make sure all files are in correct folders

### ❌ "Port 3000 already in use"
```bash
# Kill process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>

# Or use different port in .env:
PORT=3001
```

---

## 📊 File Structure Reference

```
Your site files are in:
├── public/              (What visitors see)
│   ├── index.html       (Main website)
│   ├── css/styles.css   (Styling)
│   ├── js/main.js       (Functionality)
│   ├── admin/           (Admin panel)
│   └── uploads/         (Your images)
├── server.js            (Backend)
└── .env                 (Your config)
```

---

## 🚀 When Ready for Production

### 1. Change Security Settings
```env
ADMIN_TOKEN=very_long_secure_random_token_here
DB_PASSWORD=strong_database_password
NODE_ENV=production
```

### 2. Get Domain Name
- Buy from: GoDaddy, Namecheap, Google Domains

### 3. Deploy Server
- Heroku (easiest)
- DigitalOcean ($5/month)
- AWS, VPS, etc.

See **SETUP_GUIDE.md** Deployment section for detailed steps

---

## 📞 Need Help?

1. **Full Guide**: Read `SETUP_GUIDE.md`
2. **API Docs**: Check `SETUP_GUIDE.md` → API Reference
3. **Issues**: Check Troubleshooting section in `SETUP_GUIDE.md`

---

## ✅ Checklist

- [ ] Installed dependencies (`npm install`)
- [ ] Setup database (ran SQL scripts)
- [ ] Created `.env` file
- [ ] Server running (`npm run dev`)
- [ ] Can access http://localhost:3000
- [ ] Can login to admin panel
- [ ] Updated your name & info
- [ ] Added sample portfolio project
- [ ] Changed admin token
- [ ] Customized colors

**You're all set! 🎉**

---

**Next Steps:**
1. Add more portfolio projects
2. Write blog posts
3. Add testimonials
4. Customize design
5. Deploy to production

Refer to **SETUP_GUIDE.md** for detailed instructions on any of these steps.
