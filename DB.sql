CREATE DATABASE db_users;

\c db_users;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    birth_date DATE NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    user_role VARCHAR(20) NOT NULL CHECK (user_role IN ('admin', 'user')),
    is_active BOOLEAN DEFAULT true
);