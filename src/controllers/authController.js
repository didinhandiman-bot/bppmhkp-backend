const authService = require('../services/authService');

class AuthController {
  // 1. Controller Register
  async register(req, res) {
    try {
      const { nama, email, password } = req.body;

      // Simple validation
      if (!nama || !email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Nama, email, dan password wajib diisi!'
        });
      }

      const newUser = await authService.register({ nama, email, password });

      return res.status(201).json({
        success: true,
        message: 'Registrasi berhasil!',
        data: newUser
      });
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || 'Terjadi kesalahan pada server'
      });
    }
  }

  // 2. Controller Login
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email dan password wajib diisi!'
        });
      }

      const result = await authService.login({ email, password });

      return res.status(200).json({
        success: true,
        message: 'Login berhasil!',
        data: result
      });
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || 'Terjadi kesalahan pada server'
      });
    }
  }

  // 3. Controller Get Profile (Halaman Terproteksi)
  async getMe(req, res) {
    try {
      // Data user didapat dari JWT Middleware (req.user)
      return res.status(200).json({
        success: true,
        message: 'Data profil berhasil diambil',
        data: req.user
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new AuthController();