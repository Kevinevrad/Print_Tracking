import express from "express";
import db from "./config.js";

const initDb = () => {
  // IMPORTANT : Activer le support des clés étrangères dans SQLite
  db.exec("PRAGMA foreign_keys = ON");
  const createAutreTable = `CREATE TABLE IF NOT EXISTS autres (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        format TEXT NOT NULL,
        nbre_pages INTEGER NOT NULL DEFAULT 1,  
        nbre_copies INTEGER NOT NULL DEFAULT 1,
        nbre_pages_imprimes INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`;
  db.exec(createAutreTable);

  const createProjectTable = `CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        user_id TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    )`;
  db.exec(createProjectTable);

  const createRapportTable = `CREATE TABLE IF NOT EXISTS rapports (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        format TEXT NOT NULL,
        project_id TEXT NOT NULL,
        nbre_pages INTEGER NOT NULL,
        nbre_copies INTEGER NOT NULL,
        nbre_pages_imprimes INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
    )`;
  db.exec(createRapportTable);

  const createPlanTable = `CREATE TABLE IF NOT EXISTS plans (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        format TEXT NOT NULL,
        project_id TEXT NOT NULL,
        nbre_pages INTEGER NOT NULL DEFAULT 1,
        nbre_copies INTEGER NOT NULL DEFAULT 1,
        nbre_pages_imprimes INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
    )`;
  db.exec(createPlanTable);

  const createUserTable = `CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`;
  db.exec(createUserTable);
};

export default initDb;
