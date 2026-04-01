const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const passport = require('passport');
const jwt_decode = require('jwt-decode');
require('dotenv').config();
const app = express();
const router = require('./api/routes/index')
const db = require('./db/users');
require('./db/index').runPool;


const publicRoot = 'dist'

app.use(express.json())
app.use(cors());
app.use(morgan('combined'));
app.use(passport.initialize());
//app.use(passport.session())

require('./config/passport')(passport);





app.use('/api', router);





//app.use(express.static(__dirname + "/dist/"));


//app.get(/.*/, (req, res) => {
//  res.sendFile("index.html", { root: publicRoot })
//})




app.listen(3000, function(){
    console.log('Server port: ' + 3000);
  })

