import express from 'express';
import passport from 'passport';

const router = express.Router();

// Google OAuth login route
router.get('/google', 
  (req, res, next) => {
    // Check if Google OAuth is configured
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
      return res.status(501).json({ 
        message: 'Google OAuth not configured on this server' 
      });
    }
    next();
  },
  passport.authenticate('google', { 
    scope: ['profile', 'email'] 
  })
);

// Google OAuth callback route
router.get('/google/callback',
  (req, res, next) => {
    // Check if Google OAuth is configured
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
      const frontendURL = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendURL}/auth?error=google_not_configured`);
    }
    next();
  },
  passport.authenticate('google', { 
    failureRedirect: '/auth?error=google_auth_failed',
    session: false 
  }),
  (req, res) => {
    // Successful authentication
    const { token, user } = req.user;
    
    // Redirect to frontend with token
    const frontendURL = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendURL}/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify(user))}`);
  }
);

export default router;