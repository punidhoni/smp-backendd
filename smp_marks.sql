CREATE DATABASE smp_marks;
USE smp_marks;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100),
    password VARCHAR(255),
    role VARCHAR(50)
);

INSERT INTO users(username,password,role)
VALUES
('admin','admin123','admin'),
('staff','staff123','staff');

CREATE TABLE marks_cards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100),
    reg_no VARCHAR(50),
    semester VARCHAR(20),
    passed_year VARCHAR(10),
    department VARCHAR(50),
    rack_no VARCHAR(20),
    shelf_no VARCHAR(20),
    status VARCHAR(20) DEFAULT 'Available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE issued_cards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reg_no VARCHAR(50),
    issued_to VARCHAR(100),
    issue_date DATE,
    return_date DATE,
    status VARCHAR(20)
);
