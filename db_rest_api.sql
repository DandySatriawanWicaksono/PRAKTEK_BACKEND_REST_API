-- Database: pelanggan_db

-- DROP DATABASE IF EXISTS pelanggan_db;

CREATE DATABASE pelanggan_db
    WITH
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'English_United States.1252'
    LC_CTYPE = 'English_United States.1252'
    LOCALE_PROVIDER = 'libc'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1
    IS_TEMPLATE = False;

-- TABEL PELANGGAN -- 
CREATE TABLE pelanggan ( 
id SERIAL PRIMARY KEY, 
nama VARCHAR(100), 
email VARCHAR(100), 
telepon VARCHAR(20),
alamat_rumah VARCHAR(100));

-- MEMASUKKAN DATA KE DALAM TABEL PELANGGAN --
INSERT INTO pelanggan (nama, email, telepon, alamat_rumah) VALUES 
('Andi Saputra', 'andi@gmail.com', '081234567890', 'Jl. Kemangi No.34'), 
('Budi Santoso', 'budi@gmail.com', '081345678901',  'Jl. Dukuh Kupang No.50'), 
('Citra Lestari', 'citra@gmail.com', '081456789012', 'Jl. Sido Kumpul No.99');