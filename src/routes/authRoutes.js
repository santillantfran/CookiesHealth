import express from 'express';
import { registrar, login, obtenerPerfil } from '../controllers/authController.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', registrar);
router.post('/login', login);
router.get('/perfil', verificarToken, obtenerPerfil);

export default router;