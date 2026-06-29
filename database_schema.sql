-- Designer Portfolio Website Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS designer_portfolio;
USE designer_portfolio;

-- Admin users table
CREATE TABLE admin_users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Portfolio settings (hero section, basic info)
CREATE TABLE portfolio_settings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  title VARCHAR(200),
  bio TEXT,
  profile_image VARCHAR(255),
  years_experience INT,
  total_projects INT,
  happy_clients INT,
  email VARCHAR(100),
  phone VARCHAR(20),
  location VARCHAR(100),
  about_text TEXT,
  profile_rating DECIMAL(2,1),
  rating_count INT,
  cta_text VARCHAR(255),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  image VARCHAR(255),
  image_alt VARCHAR(255),
  order_index INT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Service portfolio items (nested under services)
CREATE TABLE service_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  service_id INT NOT NULL,
  title VARCHAR(150),
  image VARCHAR(255),
  image_alt VARCHAR(255),
  link VARCHAR(255),
  order_index INT,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- Work experience table
CREATE TABLE work_experience (
  id INT PRIMARY KEY AUTO_INCREMENT,
  company_name VARCHAR(150) NOT NULL,
  location VARCHAR(100),
  job_title VARCHAR(150) NOT NULL,
  start_date DATE,
  end_date DATE,
  description TEXT,
  is_current BOOLEAN DEFAULT FALSE,
  order_index INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Portfolio/case studies table
CREATE TABLE portfolio_projects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE,
  description TEXT,
  short_description VARCHAR(500),
  image VARCHAR(255),
  image_alt VARCHAR(255),
  category VARCHAR(100),
  client_name VARCHAR(150),
  project_date DATE,
  tools_used TEXT,
  content HTML,
  featured BOOLEAN DEFAULT FALSE,
  order_index INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Testimonials table
CREATE TABLE testimonials (
  id INT PRIMARY KEY AUTO_INCREMENT,
  client_name VARCHAR(150) NOT NULL,
  client_title VARCHAR(150),
  client_image VARCHAR(255),
  rating INT,
  testimonial_text TEXT NOT NULL,
  company VARCHAR(150),
  order_index INT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Blog posts / Case studies table
CREATE TABLE blog_posts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE,
  excerpt VARCHAR(500),
  content LONGTEXT,
  featured_image VARCHAR(255),
  featured_image_alt VARCHAR(255),
  category VARCHAR(100),
  tags VARCHAR(255),
  author VARCHAR(100),
  views INT DEFAULT 0,
  published BOOLEAN DEFAULT FALSE,
  published_date DATETIME,
  order_index INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Social links table
CREATE TABLE social_links (
  id INT PRIMARY KEY AUTO_INCREMENT,
  platform VARCHAR(50) NOT NULL,
  url VARCHAR(255),
  icon_class VARCHAR(100),
  order_index INT
);

-- Site navigation menu
CREATE TABLE menu_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  label VARCHAR(100) NOT NULL,
  link VARCHAR(255),
  order_index INT,
  is_active BOOLEAN DEFAULT TRUE
);

-- Contact form submissions
CREATE TABLE contact_submissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150),
  email VARCHAR(100),
  phone VARCHAR(20),
  subject VARCHAR(255),
  message TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read BOOLEAN DEFAULT FALSE
);

-- Indexes for better query performance
CREATE INDEX idx_portfolio_projects_featured ON portfolio_projects(featured);
CREATE INDEX idx_portfolio_projects_category ON portfolio_projects(category);
CREATE INDEX idx_blog_posts_published ON blog_posts(published);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
CREATE INDEX idx_testimonials_active ON testimonials(is_active);
CREATE INDEX idx_services_active ON services(is_active);
