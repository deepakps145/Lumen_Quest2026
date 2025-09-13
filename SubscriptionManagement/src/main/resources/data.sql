-- Sample data for Spring Boot Subscription Management System

-- Insert sample USERS
INSERT INTO users (name, phone, email, password, status) VALUES
('Alice Johnson', '9876543210', 'alice@example.com', 'hashed_pass_1', 'active'),
('Bob Smith', '8765432109', 'bob@example.com', 'hashed_pass_2', 'inactive'),
('Charlie Brown', '7654321098', 'charlie@example.com', 'hashed_pass_3', 'active');

-- Insert sample SUBSCRIPTION_PLANS
INSERT INTO subscription_plans (name, price, status, description, duration_type) VALUES
('Basic Plan', 9.99, 'Active', 'Access to basic features', 'monthly'),
('Pro Plan', 19.99, 'Active', 'Access to pro features with priority support', 'monthly'),
('Enterprise Plan', 199.99, 'Active', 'Access to all features with priority support', 'yearly');

-- Insert sample ADMIN (for admin login)
INSERT INTO users (name, phone, email, password, status) VALUES
('Admin User', '1234567890', 'admin@example.com', 'admin123', 'active');

-- Additional sample data for testing
INSERT INTO users (name, phone, email, password, status) VALUES
('Demo User', '5555555555', 'demo@example.com', 'demo123', 'active'),
('Test User', '4444444444', 'test@example.com', 'test123', 'active');