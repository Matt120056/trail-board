
CREATE DATABASE IF NOT EXISTS trail_board;
USE trail_board;

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE trails (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(80) NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    category_id INT NOT NULL,
    trail_id INT NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (trail_id) REFERENCES trails(id)
);

INSERT INTO categories (name)
VALUES
('Clearing'),
('Repair'),
('Signage'),
('Safety');

INSERT INTO trails (name)
VALUES
('Wolfridge Trail'),
('Lake Ramsey Loop'),
('Kivi Park Ridge');
