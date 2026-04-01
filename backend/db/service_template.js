const oracledb = require('oracledb');
const path = require('path');
//const userName = process.env['USERPROFILE'].split(path.sep)[2];
//const loginId = path.join(userName);






function service_template_create(name, name_official, is_active, username) {
 
    return new Promise(async function(resolve, reject) {
      
      let conn;
    
  
      try {
        conn = await oracledb.getConnection(); 
    
        const sql = `BEGIN PKG_SERVICE_TEMPLATE.SERVICE_TEMPLATE_CREATE(:1, :2, :3, 
            :4, :out_id, :err_code, :msg); END;`;
  
  
        const binds = {
            1: name,
            2: name_official,
            3: is_active,
            4: username,
            out_id : { type: oracledb.STRING, dir: oracledb.BIND_OUT},
            err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
            msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
        }

        const options = {
            outFormat: oracledb.OBJECT,
        }
  
        const result = await conn.execute(sql, binds, options);
  
       console.log(result);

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
  


  module.exports.service_template_create = service_template_create;






  function service_template_update(id, name, name_official, is_active, system_user) {
 


    return new Promise(async function(resolve, reject) {
      
      let conn;
    
  
      try {
        conn = await oracledb.getConnection(); 
    
        const sql = `BEGIN PKG_SERVICE_TEMPLATE.SERVICE_TEMPLATE_UPDATE(:1, :2, :3, 
            :4, :5, :err_code, :msg); END;`;
  
  
        const binds = {
            1: id,
            2: name,
            3: name_official,
            4: is_active,
            5: system_user,
            err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
            msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
        }

        const options = {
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
  


  module.exports.service_template_update = service_template_update;








  function get_service_template_list() {
    return new Promise(async function(resolve, reject) {

        let conn;

        try {

            conn = await oracledb.getConnection();


            const sql = `BEGIN PKG_SERVICE_TEMPLATE.GET_SERVICE_TEMPLATE_LIST(:cursor, :error_code, :msg); END;`;


            bind = {
                cursor: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
                error_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
                msg: { type: oracledb.STRING, dir: oracledb.BIND_OUT }
            };

            options = {
                outFormat: oracledb.OBJECT
            };

            let result = await conn.execute(sql, bind, options);

            let retval = [];

            let resultSet = result.outBinds.cursor;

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


module.exports.get_service_template_list = get_service_template_list;







function get_service_template_hist() {
    return new Promise(async function(resolve, reject) {

        let conn;

        try {

            conn = await oracledb.getConnection();

            console.log('Connected to database');

            const sql = `BEGIN PKG_SERVICE_TEMPLATE.GET_SERVICE_TEMPLATE_HIST(:cursor, :error_code, :msg); END;`;


            bind = {
                cursor: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
                error_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
                msg: { type: oracledb.STRING, dir: oracledb.BIND_OUT }
            };

            options = {
                outFormat: oracledb.OBJECT
            };

            let result = await conn.execute(sql, bind, options);

            let retval = [];

            let resultSet = result.outBinds.cursor;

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


module.exports.get_service_template_hist = get_service_template_hist;







function service_template_by_id(id) {
  return new Promise(async function(resolve, reject) {

    let conn;


    try {

      conn = await oracledb.getConnection();

      const sql = `BEGIN PKG_SERVICE_TEMPLATE.GET_SERVICE_TEMPLATE_BY_ID(:1, :err_code, :msg, :out_list); END;`

      const binds = {
        1: id,
        err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        out_list: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }
      }

      const options = {
        outFormat: oracledb.OBJECT,
    }


      let result = await conn.execute(sql, binds, options);

      let retval = [];

      let resultSet = result.outBinds.out_list;

      let row = await resultSet.getRow();


      while(row) {

        retval.push(row);

        row = await resultSet.getRow();
    }


      resolve(retval);   
    } catch (err) {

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
  })
}


module.exports.service_template_by_id = service_template_by_id;





function service_template_hist_by_id(id) {
  return new Promise(async function(resolve, reject) {

    let conn;


    try{

      conn = await oracledb.getConnection();


      const sql = `BEGIN PKG_SERVICE_TEMPLATE.SERVICE_TEMPLATE_HIST_BY_ID(:1, :err_code, :msg, :out_list); END;`


      const binds = {
        1: id,
        err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        out_list: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }
      }

      const options = {
        outFormat: oracledb.OBJECT,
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

  })
}



module.exports.service_template_hist_by_id = service_template_hist_by_id;






function service_template_delete(id, system_user) {
  return new Promise(async function(resolve, reject) {

    let conn;

    try {

      conn = await oracledb.getConnection();

      const sql = `BEGIN PKG_SERVICE_TEMPLATE.SERVICE_TEMPLATE_DELETE(:1, :2, :err_code, :msg); END;`

      const binds = {
        1: id,
        2: system_user,
        err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
      }

      const options = {
        outFormat: oracledb.OBJECT,
    }


      let result = await conn.execute(sql, binds, options);

      resolve(result);   
    } catch (err) {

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
  })
}




module.exports.service_template_delete = service_template_delete;