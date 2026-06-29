-- sample-data.sql
-- Run this after database_schema.sql to populate with sample data
-- Usage: mysql -u root -p designer_portfolio < sample-data.sql

USE designer_portfolio;

-- Sample portfolio settings
INSERT INTO portfolio_settings (
    first_name, last_name, title, bio, years_experience, 
    total_projects, happy_clients, email, phone, location,
    about_text, profile_rating, rating_count, cta_text
) VALUES (
    'Jenny',
    'Smith',
    'Product Designer',
    'Creative designer with 10 years of experience in creating beautiful digital experiences.',
    10,
    450,
    450,
    'jenny@example.com',
    '+1 (234) 567-890',
    'New York, USA',
    'I specialize in crafting intuitive user experiences through thoughtful design. My approach combines research, strategy, and creativity to solve complex problems and create meaningful digital products.',
    5,
    120,
    'Lets Design Something Amazing'
);

-- Sample services
INSERT INTO services (name, description, image_alt, order_index, is_active) VALUES
('UI/UX Design', 'Creating beautiful and intuitive user interfaces that users love', 'UI Design Service', 1, TRUE),
('Web Design', 'Responsive web designs that look stunning on all devices', 'Web Design Service', 2, TRUE),
('Landing Page Design', 'High-converting landing pages that drive results', 'Landing Page Service', 3, TRUE);

-- Sample work experience
INSERT INTO work_experience (company_name, location, job_title, description, order_index, is_current) VALUES
('Cognizant', 'Mumbai, India', 'Experience Designer', 'Led design for enterprise applications', 1, FALSE),
('Sugee Pvt Limited', 'Mumbai, India', 'UX/UI Designer', 'Designed mobile and web applications', 2, FALSE),
('Creators Studio', 'Mumbai, India', 'Lead UI Designer', 'Head of design team', 3, TRUE);

-- Sample portfolio projects
INSERT INTO portfolio_projects (
    title, slug, description, short_description, category, 
    client_name, tools_used, featured, order_index
) VALUES
(
    'Lirante - Food Delivery Solution',
    'lirante-food-delivery',
    'A complete food delivery platform redesign focusing on user experience and modern design patterns.',
    'Food delivery application with modern UI/UX',
    'Mobile App Design',
    'Lirante',
    'Figma, Prototyping, User Research',
    TRUE,
    1
),
(
    'E-Commerce Platform Redesign',
    'ecommerce-platform-redesign',
    'Comprehensive redesign of an e-commerce platform improving conversion rates by 40%.',
    'Modern e-commerce platform design',
    'Web Design',
    'TechRetail Inc',
    'Figma, Analytics, A/B Testing',
    TRUE,
    2
),
(
    'Financial Dashboard',
    'financial-dashboard-design',
    'Complex financial dashboard for analytics and reporting.',
    'Data visualization and dashboard design',
    'Dashboard Design',
    'FinanceHub',
    'Figma, Data Visualization, Prototyping',
    TRUE,
    3
);

-- Sample testimonials
INSERT INTO testimonials (
    client_name, client_title, rating, testimonial_text, 
    company, order_index, is_active
) VALUES
(
    'John Anderson',
    'CEO',
    5,
    'Jenny transformed our digital presence completely. Her designs are not just beautiful but highly functional. Highly recommended!',
    'TechCorp',
    1,
    TRUE
),
(
    'Sarah Williams',
    'Product Manager',
    5,
    'Working with Jenny was a game-changer. Her attention to detail and understanding of user needs resulted in a 45% increase in user engagement.',
    'StartupXYZ',
    2,
    TRUE
),
(
    'Michael Chen',
    'Founder',
    5,
    'Outstanding designer! Jenny delivered beyond our expectations. The design process was smooth and the results speak for themselves.',
    'Digital Innovation Lab',
    3,
    TRUE
);

-- Sample blog posts
INSERT INTO blog_posts (
    title, slug, excerpt, category, tags, author, 
    published, published_date, order_index
) VALUES
(
    'The Future of UX Design in 2024',
    'future-ux-design-2024',
    'Exploring emerging trends and technologies that will shape the future of user experience design.',
    'UX Design',
    'ux, design, trends, future',
    'Jenny',
    TRUE,
    '2024-01-15 10:00:00',
    1
),
(
    'How to Create Better User Personas',
    'create-better-user-personas',
    'A comprehensive guide to developing accurate user personas for your design projects.',
    'User Research',
    'research, personas, ux, strategy',
    'Jenny',
    TRUE,
    '2024-01-10 09:30:00',
    2
),
(
    'Mastering Design Systems',
    'mastering-design-systems',
    'Learn how to build and maintain scalable design systems for large organizations.',
    'Design Systems',
    'design-systems, scalability, documentation',
    'Jenny',
    TRUE,
    '2024-01-05 14:20:00',
    3
);

-- Sample social links
INSERT INTO social_links (platform, url, icon_class, order_index) VALUES
('LinkedIn', 'https://linkedin.com/in/jennysmith', 'fab fa-linkedin', 1),
('Twitter', 'https://twitter.com/jennysmith', 'fab fa-twitter', 2),
('Instagram', 'https://instagram.com/jennysmith', 'fab fa-instagram', 3),
('Dribbble', 'https://dribbble.com/jennysmith', 'fab fa-dribbble', 4),
('GitHub', 'https://github.com/jennysmith', 'fab fa-github', 5);

-- Sample menu items
INSERT INTO menu_items (label, link, order_index, is_active) VALUES
('Home', '#home', 1, TRUE),
('Services', '#services', 2, TRUE),
('Portfolio', '#portfolio', 3, TRUE),
('Blog', '#blog', 4, TRUE),
('Contact', '#contact', 5, TRUE);

-- Sample contact submissions (for demonstration)
INSERT INTO contact_submissions (name, email, phone, subject, message) VALUES
(
    'Alex Johnson',
    'alex@example.com',
    '+1 (555) 123-4567',
    'Design Consultation Request',
    'Hi Jenny, I am interested in discussing a potential project for our startup. Would you be available for a call next week?',
    NOW(),
    FALSE
),
(
    'Maria Garcia',
    'maria@example.com',
    '+1 (555) 234-5678',
    'Collaboration Opportunity',
    'Love your work! Would love to collaborate on a design project. Please get back to me at your earliest convenience.',
    NOW(),
    FALSE
);

-- Verify data insertion
SELECT '✓ Portfolio Settings' AS Status, COUNT(*) as Count FROM portfolio_settings
UNION ALL
SELECT '✓ Services', COUNT(*) FROM services
UNION ALL
SELECT '✓ Work Experience', COUNT(*) FROM work_experience
UNION ALL
SELECT '✓ Portfolio Projects', COUNT(*) FROM portfolio_projects
UNION ALL
SELECT '✓ Testimonials', COUNT(*) FROM testimonials
UNION ALL
SELECT '✓ Blog Posts', COUNT(*) FROM blog_posts
UNION ALL
SELECT '✓ Social Links', COUNT(*) FROM social_links
UNION ALL
SELECT '✓ Contact Messages', COUNT(*) FROM contact_submissions;

COMMIT;
