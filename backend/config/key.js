const md5 = require('md5');
require('dotenv').config();
 
const secret = 'A realibus ad realiora';

console.log(process.env.SECRET_KEY)

console.log(md5(secret));