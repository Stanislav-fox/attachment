const pool = require('../../db/index');
const db = require('../../db/users');



module.exports.test = async function() {

    try {

      
        await pool.getPool; 
    
        const result = await db.system_user_check('username_test', 'fsfsfsfs');

       return result;
        
      } catch (err) {
        console.log('Ошибка', err);
      }
}