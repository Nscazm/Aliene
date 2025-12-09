-- Active: 1761490660555@@localhost@3306@incident_report
CREATE DATABASE incident_report CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

USE incident_report

CREATE TABLE user (
    id INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    email VARCHAR(225) NOT NULL,
    password VARCHAR(225) NOT NULL
)

CREATE TABLE risks (
    id INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    risk VARCHAR(225) NOT NULL
)

CREATE TABLE types (
    id INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    type VARCHAR(225) NOT NULL,
    risk_id INT,
    Foreign Key (risk_id) REFERENCES risks (id)
)

CREATE TABLE report (
    id INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    user_id INT,
    type_id INT,
    street VARCHAR(225),
    barangay VARCHAR(225),
    description TEXT,
    image VARCHAR(225),
    Foreign Key (type_id) REFERENCES types (id),
    Foreign Key (user_id) REFERENCES user (id)
)

INSERT INTO
    streets (street)
VALUES ('Padre diaz st.'),
    ('V. Zuniga st.'),
    ('C. Godladera st.'),
    ('T. Decastro st.');

INSERT INTO
    barangays (barangay)
VALUES ('Zone 7'),
    ('Zone 6'),
    ('Zone 5'),
    ('Zone 4'),
    ('Zone 2'),
    ('Zone 8'),
    ('Fabrica'),
    ('Aquino');