const oracledb = require('oracledb');
const path = require('path');
//const userName = process.env['USERPROFILE'].split(path.sep)[2];
//const loginId = path.join(userName);








function attachment_type_test_create(MS_Segment_group_id, Name, Prefix, Max_size, is_required, description, system_user, in_application_id) {
 
    return new Promise(async function(resolve, reject) {
      
      let conn;
    
      

      try {
        conn = await oracledb.getConnection(); 
    
        const sql = `BEGIN PKG_ATTACHMENT_TYPE_TEST.attachment_type_test_create(:1, :2, :3, 
            :4, :5, :6, :7, :8, :err_code, :msg); END;`;
  
  
        const binds = {
            1: MS_Segment_group_id,
            2: Name,
            3: Prefix,
            4: Max_size,
            5: is_required,
            6: description,
            7: system_user,
            8: in_application_id,
            err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
            msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
        }

        const options = {
            outFormat: oracledb.OBJECT,
        }
  
        const result = await conn.execute(sql, binds, options);
  
  //     console.log(result);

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
  


  module.exports.attachment_type_test_create = attachment_type_test_create;









  function attachment_type_update(in_id, MS_Segment_group_id, Name, Prefix, Max_size, is_required, description, system_user){
 


    return new Promise(async function(resolve, reject) {
      
      let conn;
    
  
      try {
        conn = await oracledb.getConnection(); 
    
        const sql = `BEGIN PKG_ATTACHMENT_TYPE_TEST.attachment_type_test_update(:1, :2, :3, 
            :4, :5, :6, :7, :8, :err_code, :msg); END;`;
  
  
        const binds = {
            1: in_id,
            2: MS_Segment_group_id,
            3: Name,
            4: Prefix,
            5: Max_size,
            6: is_required,
            7: description,
            8: system_user,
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
  


  module.exports.attachment_type_update = attachment_type_update;









  function attachment_type_delete(id) {
    return new Promise(async function(resolve, reject) {
  
      let conn;
  
      try {
  
        conn = await oracledb.getConnection();
  
        const sql = `BEGIN PKG_ATTACHMENT_TYPE_TEST.attachment_type_test_delete(:1, :2, :err_code, :msg); END;`
  
        const binds = {
          1: id,
          2: loginId,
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
  
  
  
  
  module.exports.attachment_type_delete = attachment_type_delete;














function get_attachment_type_list() {
    return new Promise(async function(resolve, reject) {

        let conn;

        try {

            conn = await oracledb.getConnection();


            const sql = `BEGIN PKG_ATTACHMENT_TYPE_TEST.get_attachment_type_list(:cursor, :error_code, :msg); END;`;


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


module.exports.get_attachment_type_list = get_attachment_type_list;











function get_attachment_hist_by_id(id) {
    return new Promise(async function(resolve, reject) {
  
      let conn;
  
  
      try{
  
        conn = await oracledb.getConnection();
  
  
        const sql = `BEGIN PKG_ATTACHMENT_TYPE_TEST.get_attachment_type_hist_by_id(:1, :out_list, :err_code, :msg); END;`
  
  
        const binds = {
          1: id,
          out_list: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, 
          err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
          msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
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
  
//      console.log(retval)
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
  
  
  
  module.exports.get_attachment_hist_by_id = get_attachment_hist_by_id;










function get_attachment_app_list_by_id(id) {
    return new Promise(async function(resolve, reject) {
  
      let conn;
  
  
      try{
  
        conn = await oracledb.getConnection();
  
  
        const sql = `BEGIN PKG_ATTACHMENT_APP_REL_TEST.get_attachment_app_list_by_id(:1, :out_list, :err_code, :msg); END;`
  
  
        const binds = {
          1: id,
          out_list: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, 
          err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
          msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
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
  
  //    console.log(retval)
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
  
  
  
  module.exports.get_attachment_app_list_by_id = get_attachment_app_list_by_id;






  function get_attachment_app_hist_by_id(id) {
    return new Promise(async function(resolve, reject) {
  
      let conn;
  
  
      try{
  
        conn = await oracledb.getConnection();
  
  
        const sql = `BEGIN PKG_ATTACHMENT_APP_REL_TEST.get_attachment_app_hist_by_id(:1, :out_list, :err_code, :msg); END;`
  
  
        const binds = {
          1: id,
          out_list: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, 
          err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
          msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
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
  
  //    console.log(retval)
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
  
  
  
  module.exports.get_attachment_app_hist_by_id = get_attachment_app_hist_by_id;









function get_attachment_type_by_id(id) {
    return new Promise(async function(resolve, reject) {
  
      let conn;
  
  
      try{
  
        conn = await oracledb.getConnection();
  
  
        const sql = `BEGIN PKG_ATTACHMENT_TYPE_TEST.get_attachment_type_by_id(:1, :out_list, :err_code, :msg); END;`
  
  
        const binds = {
          1: id,
          out_list: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }, 
          err_code : { type: oracledb.STRING, dir: oracledb.BIND_OUT },
          msg : { type: oracledb.STRING, dir: oracledb.BIND_OUT }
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
  
 //     console.log(retval)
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
  
  
  
  module.exports.get_attachment_type_by_id = get_attachment_type_by_id;







function attachment_app_create(Attachmnet_type_ID, Application_ID) {
 
    return new Promise(async function(resolve, reject) {
      
      let conn;
    
      console.log(Attachmnet_type_ID, Application_ID)      

      try {
        conn = await oracledb.getConnection(); 
    
        const sql = `BEGIN  PKG_ATTACHMENT_APP_REL_TEST.attachment_type_app_rel_create(:1, :2, :3, :err_code, :msg); END;`;
  
  
        const binds = {
            1: Attachmnet_type_ID,
            2: Application_ID,
            3: loginId,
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
  


  module.exports.attachment_app_create = attachment_app_create;







  function attachment_app_delete(id) {
    return new Promise(async function(resolve, reject) {
  
      let conn;
  
      try {
  
        conn = await oracledb.getConnection();
  
        const sql = `BEGIN PKG_ATTACHMENT_APP_REL_TEST.attachment_app_delete(:1, :2, :err_code, :msg); END;`
  
        const binds = {
          1: id,
          2: loginId,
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
  
  
  
  
  module.exports.attachment_app_delete = attachment_app_delete;







  function attachment_app_update(in_id, in_Attachment_type, in_application_id, system_user){
 


    return new Promise(async function(resolve, reject) {
      
      let conn;
    
  
      try {
        conn = await oracledb.getConnection(); 
    
        const sql = `BEGIN PKG_ATTACHMENT_APP_REL_TEST.attachment_type_test_update(:1, :2, :3, 
            :4, :err_code, :msg); END;`;
  
  
        const binds = {
            1: in_id,
            2: in_Attachment_type,
            3: in_application_id,
            4: system_user,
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
  


  module.exports.attachment_app_update = attachment_app_update;