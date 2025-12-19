import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';
import { v4 as uuidv4 } from 'uuid';

const isDev = !app.isPackaged;
const dbPath = isDev
  ? path.join(process.cwd(), 'db', 'skillgap.db')
  : path.join(app.getPath('userData'), 'skillgap.db');

let db: Database.Database;

export function initDB() {
  console.log('Initializing Database at:', dbPath);
  try {
    db = new Database(dbPath, { verbose: console.log });
    db.pragma('journal_mode = WAL');
  } catch (err) {
    console.error('Failed to initialize database:', err);
    throw err;
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS roles (
      id TEXT PRIMARY KEY,
      name TEXT,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS role_skills (
      id TEXT PRIMARY KEY,
      role_id TEXT,
      skill TEXT,
      importance INTEGER, -- 1: Nice to have, 2: Important, 3: Essential
      FOREIGN KEY(role_id) REFERENCES roles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_skills (
      id TEXT PRIMARY KEY,
      skill TEXT,
      proficiency INTEGER -- 1: Beginner, 2: Intermediate, 3: Advanced
    );

    CREATE TABLE IF NOT EXISTS skill_gaps (
      id TEXT PRIMARY KEY,
      skill TEXT,
      status TEXT, -- 'missing' | 'partial' | 'matched'
      importance INTEGER,
      reason TEXT
    );

    CREATE TABLE IF NOT EXISTS roadmap (
      id TEXT PRIMARY KEY,
      skill TEXT,
      status TEXT, -- 'todo' | 'learning' | 'done'
      step_order INTEGER,
      description TEXT
    );
  `);

  seedDefaultRoles();
}

function seedDefaultRoles() {
  const stmt = db.prepare('SELECT count(*) as count FROM roles');
  const result = stmt.get() as { count: number };

  if (result.count === 0) {
    const sdeId = uuidv4();
    const daId = uuidv4();

    // Insert Roles
    const insertRole = db.prepare('INSERT INTO roles (id, name, description) VALUES (?, ?, ?)');
    insertRole.run(sdeId, 'Software Development Engineer', 'Build and maintain software systems.');
    insertRole.run(daId, 'Data Analyst', 'Analyze data to provide business insights.');

    // Insert Skills for SDE
    const insertSkill = db.prepare('INSERT INTO role_skills (id, role_id, skill, importance) VALUES (?, ?, ?, ?)');
    insertSkill.run(uuidv4(), sdeId, 'JavaScript', 3);
    insertSkill.run(uuidv4(), sdeId, 'React', 3);
    insertSkill.run(uuidv4(), sdeId, 'Node.js', 2);
    insertSkill.run(uuidv4(), sdeId, 'SQL', 2);

    // Insert Skills for Data Analyst
    insertSkill.run(uuidv4(), daId, 'SQL', 3);
    insertSkill.run(uuidv4(), daId, 'Python', 3);
    insertSkill.run(uuidv4(), daId, 'Tableau', 2);
    insertSkill.run(uuidv4(), daId, 'Excel', 2);

    console.log('Seeded default roles.');
  }
}

export function getAllRoles() {
  return db.prepare('SELECT * FROM roles').all();
}

export function getRoleSkills(roleId: string) {
  return db.prepare('SELECT * FROM role_skills WHERE role_id = ?').all(roleId);
}

export function addUserSkill(skill: string, proficiency: number) {
  const id = uuidv4();
  // Check if exists first? Or replace
  const stmt = db.prepare('INSERT OR REPLACE INTO user_skills (id, skill, proficiency) VALUES (?, ?, ?)');
  // Wait, replace might kill ID if unique. Better:
  // Upsert logic if skill is unique? Not enforced in schema yet.
  // Let's enforce uniqueness on skill name for now? Or just insert.
  // For simplicity, just insert.
  return stmt.run(id, skill, proficiency);
}

export function getUserSkills() {
  return db.prepare('SELECT * FROM user_skills').all();
}

export function clearUserSkills() {
  return db.prepare('DELETE FROM user_skills').run();
}
