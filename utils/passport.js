import passport from 'passport';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import User from '../user/model/user.model.js';
import dotenv from 'dotenv';
import generateToken from './generateToken.js';
dotenv.config();
let prod = 'https://ecomdev-d1485e509396.herokuapp.com';
let dev = 'http://localhost:5000';
export const setupPassport = () => {
    passport.use(new FacebookStrategy({
      clientID: process.env.FACEBOOK_APP,
      clientSecret: process.env.FACEBOOK_SECRET,
      callbackURL: `${prod}/api/v1/users/facebook/callback`,
      profileFields: ['id', 'displayName', 'photos', 'email']
    },
    async function(accessToken, refreshToken, profile, cb) {
      try {
        let user = await User.findOne({ facebookId: profile.id });
        if (!user) {
          user = new User({
            facebookId: profile.id,
            firstName: profile.displayName,
            email: profile.emails[0].value,
            profilePicture: profile.photos[0].value
          });
          await user.save();
        }
        return cb(null, user);
      } catch (err) {
        return cb(err);
      }
    }));
  
    passport.serializeUser((user, done) => {
      done(null, user.id);
    });
  
    passport.deserializeUser(async (id, done) => {
      try {
        const user = await User.findById(id);
        done(null, user);
      } catch (err) {
        done(err);
      }
    });
  };