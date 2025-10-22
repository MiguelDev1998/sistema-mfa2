const pool = require('../models/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6 dígitos
}

exports.register = async (req, res) => {
  const { email, nombre, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email y password requeridos' });

  try {
    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query('INSERT INTO usuarios (email, nombre, password_hash) VALUES (?, ?, ?)', [email, nombre, hash]);
    res.json({ ok: true, id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ message: 'Email ya registrado' });
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email y password requeridos' });

  try {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(401).json({ message: 'Credenciales inválidas' });

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: 'Credenciales inválidas' });

    // Generar OTP, guardar en tabla y enviar por correo
    const code = generateOTP();
    const ttlMin = parseInt(process.env.OTP_TTL_MIN || '10');
    const expiresAt = new Date(Date.now() + ttlMin * 60 * 1000);

    await pool.query('INSERT INTO otps (usuario_id, code, expires_at) VALUES (?, ?, ?)', [user.id, code, expiresAt]);

    // Enviar correo
    await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: user.email,
      subject: 'Tu código OTP (MFA) - Proyecto',
      text: `Tu código de verificación es: ${code}. Expira en ${ttlMin} minutos.`
    });

    // Para el frontend: retornar un token temporal (opcional) o el id usuario
    res.json({ ok: true, usuario_id: user.id, message: 'OTP enviado por correo' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.verifyOtp = async (req, res) => {
  const { usuario_id, code } = req.body;
  if (!usuario_id || !code) return res.status(400).json({ message: 'usuario_id y code requeridos' });

  try {
    const [rows] = await pool.query('SELECT * FROM otps WHERE usuario_id = ? AND code = ? AND used = 0 ORDER BY created_at DESC LIMIT 1', [usuario_id, code]);
    if (rows.length === 0) return res.status(401).json({ message: 'Código inválido' });

    const otp = rows[0];
    const now = new Date();
    if (now > new Date(otp.expires_at)) return res.status(401).json({ message: 'Código expirado' });

    // marcar como usado
    await pool.query('UPDATE otps SET used = 1 WHERE id = ?', [otp.id]);

    // generar JWT final para sesión
    const token = jwt.sign({ usuario_id }, process.env.JWT_SECRET, { expiresIn: '2h' });

    res.json({ ok: true, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};
