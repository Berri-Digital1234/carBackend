import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';

// Only configure Google OAuth if credentials are provided
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  // Configure Google OAuth Strategy
  passport.use(new GoogleStrategy({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/google/callback'
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Extract user info from Google profile
        const email = profile.emails[0].value;
        const name = profile.displayName;
        const googleId = profile.id;
        const picture = profile.photos[0]?.value;

        // Check if user already exists with this Google ID
        let user = await User.findOne({ email: email });

        if (user) {
          // Update existing user with Google ID if not already set
          if (!user.googleId) {
            user.googleId = googleId;
            user.avatar = picture || user.avatar;
            await user.save();
          }
        } else {
          // Create new user
          user = await User.create({
            name: name,
            email: email,
            googleId: googleId,
            avatar: picture || '',
            password: '' // No password for Google users
          });
        }

        // Generate JWT token
        const token = jwt.sign(
          { id: user._id, email: user.email },
          process.env.JWT_SECRET || 'your-secret-key',
          { expiresIn: '7d' }
        );

        // Return user and token
        return done(null, { user, token });
      } catch (error) {
        return done(error, null);
      }
    }
  ));
} else {
  console.log('Google OAuth not configured: Missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET');
}

export default passport;