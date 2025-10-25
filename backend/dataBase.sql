USE jobboard;
 
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(80) NOT NULL,
  last_name VARCHAR(80) NOT NULL,
  email VARCHAR(160) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('candidate','recruiter','admin') DEFAULT 'candidate',
  token VARCHAR(255) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
 
CREATE TABLE companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  website VARCHAR(255),
  description TEXT,
  staff_size ENUM('1-10','11-50','51-200','201-500','501-1000','1001+') DEFAULT '1-10',
  headquarters VARCHAR(120),
  founded YEAR,
  profile_image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
 
CREATE TABLE jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(120) NOT NULL,
  company_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);
 
CREATE TABLE applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  job_id INT NOT NULL,
  status ENUM('pending','review','accepted','rejected') DEFAULT 'pending',
  cv_data LONGBLOB,
  cv_name VARCHAR(255),
  cv_mime_type VARCHAR(100),
  cv_size INT,
  cover_letter_data LONGBLOB,
  cover_letter_name VARCHAR(255),
  cover_letter_mime_type VARCHAR(100),
  cover_letter_size INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
  UNIQUE (user_id, job_id)
);

CREATE TABLE company_members(
  company_id INT NOT NULL,
  user_id INT NOT NULL,
  role ENUM('owner','recruiter') DEFAULT 'recruiter',
  PRIMARY KEY (company_id, user_id),
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);



INSERT INTO companies (name, website, description, staff_size, headquarters, founded, profile_image)
VALUES
('NovaTech Solutions', 'https://www.novatech.ai', 
 'Startup innovante spécialisée dans les solutions d’intelligence artificielle et d’automatisation pour entreprises.', 
 '51-200', 'Paris, France', 2021, 'novatech_logo.png'),
('GreenTaste Café', 'https://www.greentastecafe.fr', 
 'Chaîne de cafés écoresponsables offrant des produits bio et locaux, axée sur la durabilité et la qualité.', 
 '11-50', 'Lyon, France', 2018, 'greentaste_logo.png');

INSERT INTO jobs (title, description, location, company_id)
VALUES
('Data Scientist', 
 'Analyse de grands ensembles de données, développement de modèles prédictifs et optimisation des processus d’IA.', 
 'Paris, France', 1),
('Ingénieur Logiciel Full-Stack', 
 'Développement de solutions web modernes basées sur React et Python, maintenance et intégration continue.', 
 'Paris, France', 1),
('Manager de Café', 
 'Supervision des opérations quotidiennes, gestion de l’équipe et maintien d’un service client exceptionnel.', 
 'Lyon, France', 2),
('Barista', 
 'Préparation de cafés artisanaux, accueil chaleureux et maintien d’un environnement convivial.', 
 'Lyon, France', 2);

INSERT INTO users (first_name, last_name, email, password_hash, role)
VALUES
('Admin', 'Admin', 'admin@admin.fr', '$2b$10$pCOdDVfW5bHVoeSYNJrGB.BKnEAvIWw2H8UB4QNilC374J2YIYT32', 'admin');

