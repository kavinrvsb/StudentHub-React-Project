const { pool } = require('../config/db');

const columns = 'id, full_name, email, phone, course, year_of_study, department, address, created_at, updated_at';

async function createStudent(req, res, next) {
  try {
    const { full_name, email, phone, course, year_of_study, department, address = null } = req.body;
    const [result] = await pool.execute(
      `INSERT INTO students (full_name, email, phone, course, year_of_study, department, address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [full_name, email, phone, course, Number(year_of_study), department, address]
    );
    const [rows] = await pool.execute(`SELECT ${columns} FROM students WHERE id = ?`, [result.insertId]);
    return res.status(201).json({ success: true, message: 'Student registered successfully', data: rows[0] });
  } catch (error) {
    next(error);
  }
}

async function getStudents(req, res, next) {
  try {
    const { search = '', department = '', course = '' } = req.query;
    const conditions = [];
    const values = [];
    if (search.trim()) {
      conditions.push('(full_name LIKE ? OR email LIKE ? OR phone LIKE ?)');
      const term = `%${search.trim()}%`;
      values.push(term, term, term);
    }
    if (department.trim()) {
      conditions.push('department = ?');
      values.push(department.trim());
    }
    if (course.trim()) {
      conditions.push('course = ?');
      values.push(course.trim());
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.execute(
      `SELECT ${columns} FROM students ${where} ORDER BY created_at DESC`, values
    );
    return res.status(200).json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    next(error);
  }
}

async function getStudentById(req, res, next) {
  try {
    const [rows] = await pool.execute(
      `SELECT ${columns} FROM students WHERE id = ?`, [Number(req.params.id)]
    );
    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    return res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    next(error);
  }
}

async function updateStudent(req, res, next) {
  try {
    const { full_name, email, phone, course, year_of_study, department, address = null } = req.body;
    const [result] = await pool.execute(
      `UPDATE students
       SET full_name = ?, email = ?, phone = ?, course = ?, year_of_study = ?, department = ?, address = ?
       WHERE id = ?`,
      [full_name, email, phone, course, Number(year_of_study), department, address, Number(req.params.id)]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    const [rows] = await pool.execute(`SELECT ${columns} FROM students WHERE id = ?`, [Number(req.params.id)]);
    return res.status(200).json({ success: true, message: 'Student updated successfully', data: rows[0] });
  } catch (error) {
    next(error);
  }
}

async function deleteStudent(req, res, next) {
  try {
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [Number(req.params.id)]);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    return res.status(200).json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    next(error);
  }
}

module.exports = { createStudent, getStudents, getStudentById, updateStudent, deleteStudent };
