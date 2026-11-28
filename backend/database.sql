CREATE DATABASE isgs_tlemmna_db;
USE isgs_tlemmna_db;

CREATE TABLE users (
   id INT AUTO_INCREMENT PRIMARY KEY,
   username VARCHAR(100) NOT NULL UNIQUE,
   password VARCHAR(255) NOT NULL
);

CREATE TABLE activities (
   id INT AUTO_INCREMENT PRIMARY KEY,
   title VARCHAR(150) NOT NULL,
   description TEXT,
   activity_date DATETIME,
   location VARCHAR(150)
);
