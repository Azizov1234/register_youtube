-- Active: 1766377961597@@127.0.0.1@5432@register
CREATE table users(
    id serial primary key,
    username varchar(255) not null UNIQUE,
    email TEXT not null UNIQUE,
    password VARCHAR(255) not null
);



