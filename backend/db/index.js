const oracledb = require('oracledb');
const dbConfig = require('../config/db_config');
const db = require('../db/service_template')


function createPool() {
    return new Promise(async function(resolve, reject) {
      try {
        await oracledb.createPool(dbConfig);
  
        resolve();
      } catch (err) {
        reject(err);
      }
    });
}


module.exports.createPool = createPool;





function getPool() {
    return new Promise(async function(resolve, reject) {
        try {
            await oracledb.getPool();

            resolve();
        } catch(err) {
            reject(err);
        }
    });
}

module.exports.getPool = getPool;




async function runPool() {

    await createPool();


/*
    await db.attachment_type_update(103, '1',  'test4', 'test4', '7', 1, 'test4', 'student')
    .then(result => {
      console.log(result)
    })
  */

/*
    await db.get_attachment_type_list()
    .then(result => {
      console.log(result)
    })
*/

/*
    await db.attachment_type_test_create()
    .then(result => {
      console.log(result)
    })
*/

/*
    await db.attachment_type_test_create(1, 'test3', 'test', 4,  1, 'test3')
    .then(result => {
      let user = result.outBinds;
      console.log(user)
    })
*/

/*
    await db.service_template_update(22, 'new6', 'new6', '1', 'student')
    .then(result => {
      let user = result.outBinds;
      console.log(user)
    })
*/

/*
    await db.get_service_template_list()
    .then(result => {
      console.log(result)
    })
*/

}



module.exports = runPool = runPool();










