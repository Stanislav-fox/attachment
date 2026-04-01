const JwtStrategy = require('passport-jwt').Strategy;
const ExtratJwt = require('passport-jwt').ExtractJwt;
const jwt_decode = require('jwt-decode');
const db = require('./../db/users')
const passport = require('passport');



const opts = {};
opts.jwtFromRequest = ExtratJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = process.env.SECRET_KEY;


module.exports = passport => {
    passport.use(
        new JwtStrategy(opts, (user, done) => {
            db.system_user_by_id(user.id).then(user => {
                if (user) return done(null, user);
                return done(null, false);
            }).catch(err => console.log(err));
        })
    );
};






