CREATE DATABASE IF NOT EXISTS studenthub
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE studenthub;

CREATE TABLE IF NOT EXISTS students (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  course VARCHAR(100) NOT NULL,
  year_of_study TINYINT UNSIGNED NOT NULL,
  department VARCHAR(100) NOT NULL,
  address VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_students_email (email),
  KEY idx_students_name (full_name)
);

INSERT IGNORE INTO students (full_name,email,phone,course,year_of_study,department,address) VALUES
('Aarav Menon','aarav.demo@example.com','9876543210','B.Tech IT',3,'Information Technology','Coimbatore'),
('Meera Krishnan','meera.demo@example.com','9876501234','B.E CSE',2,'Computer Science','Trichy'),
('Ishaan Raj','ishaan.demo@example.com','9876512345','B.Tech IT',4,'Information Technology','Karur'),
('Nila Devi','nila.demo@example.com','9876523456','B.E ECE',1,'Electronics','Salem');
