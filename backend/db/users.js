const oracledb = require('oracledb');
const path = require('path');
//const userName = process.env['USERPROFILE'].split(path.sep)[2];
//const loginId = path.join(userName);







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





function get_system_user_list() {
    return new Promise(async function(resolve, reject) {
  
        let conn;
  
        try {
  
            conn = await oracledb.getConnection();
  
  
            const sql = `BEGIN PKG_SYSTEM_USER.SYSTEM_USER_GET_LIST(:out_list, :error_code, :msg); END;`;
  
  
            bind = {
                out_list: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
                error_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
                msg: { type: oracledb.STRING, dir: oracledb.BIND_OUT }
            };
  
            options = {
                outFormat: oracledb.OBJECT
            };
  
            let result = await conn.execute(sql, bind, options);
  
            let retval = [];
  
  
            let resultSet = result.outBinds.out_list;
  
  
            let row = await resultSet.getRow();
  
      
  
            while(row) {
  
                retval.push(row);
  
                row = await resultSet.getRow();
            }
  
  
            resolve(retval);          
        } catch(err) {
  
            console.log('Ошибка ', err);
  
            reject(err);
        } finally {
            if (conn) {
                try {
                    await conn.close();                   
                } catch(err) {
                    console.log('Ошибка закрытия соединения', err);
                }
            }
        }
    });
  }
  
  
  module.exports.get_system_user_list = get_system_user_list;
  
  
  
  
  
  
  
  
  function system_username_create(username, password, last_name, first_name, email, system_user, phone_work, phone_mobile) {
   
      return new Promise(async function(resolve, reject) {
        
        let conn;
      
    
        try {
          conn = await oracledb.getConnection(); 
    
          const sql = `BEGIN PKG_SYSTEM_USER.SYSTEM_USER_CREATE(:1, :2, :3, 
              :4, :5, :6, :7, :8, :err_code, :msg); END;`;
    
    
          const binds = {
              1: username ,
              2: password,
              3: last_name,
              4: first_name,
              5: email,
              6: system_user, 
              7: phone_work,
              8: phone_mobile,
              err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
              msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
          }
  
          const options = {
              autoCommit: true,
              outFormat: oracledb.OBJECT,
          }
    
          const result = await conn.execute(sql, binds, options);
    
  
          resolve(result);
        } catch (err) {
          console.log('Ошибка', err);
    
          reject(err);
        } finally {
      
          if (conn) {
            try {
              await conn.close();
            } catch (err) {
              console.log('Ошибка, закрытие соединения', err);
            }
          }
        }
      });
    }
    
    module.exports.system_username_create = system_username_create;
  
  
  
  
  
  
    function system_user_update(id, password, last_name, first_name, email, system_user, phone_work, phone_mobile, filial_id) {
      return new Promise(async function(resolve, reject) {
  
          let conn;
  
          try {
  
              conn = await oracledb.getConnection();
  
              const sql = `BEGIN PKG_SYSTEM_USER.SYSTEM_USER_UPDATE(:1, :2, :3, :4, :5, :6, :7, :8, :9, err_code, msg); END;`
  
  
              const binds = {
  
                  1: id,
                  2: password,
                  3: last_name,
                  4: first_name,
                  5: email,
                  6: system_user,
                  7: phone_work,
                  8: phone_mobile,
                  9: filial_id,
                  err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
                  msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
  
              }
  
              const options = {
                  outFormat: oracledb.OBJECT,
              }
  
              const result =  conn.execute(sql, binds, options);
  
        //      console.log(result.outBinds)
              resolve(result);
          } catch(err) {
              console.log('Ошибка', err);
  
              reject(err);
          } finally {
  
              if(conn) {
                  try {
                      await conn.close();
  
                  } catch (err)
                  {
                      console.log('Ошибка закрытия соединения ', err);
  
                  }
              }
          }
      })
  
    }
  
   
  
    
  module.exports.system_user_update = system_user_update;
  
  
  
  
  
  
  function system_user_check(username, password) {
      return new Promise(async function(resolve, reject) {
          
          let conn;
  
   //       console.log(username, password);
  
          try {
  
              conn = await oracledb.getConnection();
  
  
              const sql = `BEGIN PKG_SYSTEM_USER.SYSTEM_USER_CHECK(:1, :2, :out_username, :out_id, :out_role, :err_code, :msg); END;`;
  
              const binds = {
  
                  1: username,
                  2: password,
                  out_username : {type: oracledb.STRING, dir: oracledb.BIND_OUT},
                  out_id: {type: oracledb.NUMBER, dir: oracledb.BIND_OUT},
                  out_role: {type: oracledb.NUMBER, dir: oracledb.BIND_OUT},
                  err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
                  msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
  
              }
  
              const options = {
  
                  outFormat: oracledb.OBJECT
  
              }
  
              const result = await conn.execute(sql, binds, options);
  
  
              resolve(result);
  
          } catch(err){
              console.log('Ошибка ', err);
              
              reject(err)
          } finally {
  
              if(conn) {
                  try {
                      await conn.close();
                  } catch(err) {
                      console.log('Ошибка, закрытие соединения', err);
                  }
              }
          }
      })
  }
  
  
  module.exports.system_user_check = system_user_check;
  
  
  
  
  


  function system_user_by_id(in_id) {
    return new Promise(async function(resolve, reject) {
        
        let conn;

 //       console.log(username, password);

        try {

            conn = await oracledb.getConnection();


            const sql = `BEGIN PKG_SYSTEM_USER.SYSTEM_USER_BY_ID(:1, :out_list, :err_code, :msg); END;`;

            const binds = {
                1: in_id,
                out_list: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
                err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
                msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }

            }

            const options = {

                outFormat: oracledb.OBJECT

            }

            const result = await conn.execute(sql, binds, options);

            let retval = [];
      
            let resultSet = result.outBinds.out_list;
      
      //      let err_code = result.outBinds.err_code;
      
      //      let msg  = result.outBinds.msg;
      
      
            let row = await resultSet.getRow();
      
            while(row) {
      
              retval.push(row);
      
              row = await resultSet.getRow();
          }
      
      
          resolve(retval)
          } catch(err) {
      
            console.log('Ошибка ', err);
      
            reject(err)
          } finally {
            if (conn) {
      
              try {
      
                await conn.close();
      
             } catch(err) {
      
                console.log('Ошибка закрытия соединения', err);
            }
        }
}
    }
    )}

module.exports.system_user_by_id = system_user_by_id;
  
  
  