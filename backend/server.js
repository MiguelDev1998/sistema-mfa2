const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const authCtrl = require('./controllers/auth.controller');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.post('/api/auth/register', authCtrl.register);
app.post('/api/auth/login', authCtrl.login);        // en este paso se envía el OTP por correo
app.post('/api/auth/verify-otp', authCtrl.verifyOtp);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend escuchando en ${PORT}`));
