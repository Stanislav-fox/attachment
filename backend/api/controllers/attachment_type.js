const pool = require('../../db/index');
const db = require('../../db/attachment_type');
const path = require('path');
//const userName = process.env['USERPROFILE'].split(path.sep)[2];
//const loginId = path.join(userName);





module.exports.get_attachment_type_list = async function(req, res) {



    try {

      
        await pool.getPool; 
    
        const service_template = await db.get_attachment_type_list();

  //      res.setHeader('Content-type', 'application/json');
  //      res.send(service_template);

      res.status(200).json(service_template)
        
      } catch (err) {
        console.log('Ошибка', err);
      }

}




module.exports.attachment_type_test_create = async function(req, res) {



   let {name, ms_Segment_group_id, prefix, max_size, is_required, description, application_id, username }  = req.body;

  
   console.log(username)


  try {

      
    await pool.getPool; 

    const result = await db.attachment_type_test_create(ms_Segment_group_id, name, prefix, max_size, is_required, description, username, application_id)


 //   console.log(result)
    
    res.status(200).json(result.outBinds)

  } catch (err) {
    console.log('Ошибка', err);
  }


}




module.exports.update_attachment_type = async function(req, res) {


     let { id }  = req.params; 

//     console.log(req.body)

     let {name, ms_Segment_group_id, prefix, max_size, is_required, description, username }  = req.body;

//     console.log(id)


    try{

      await pool.getPool; 


      const result = await db.attachment_type_update(id, ms_Segment_group_id, name, prefix, max_size, is_required, description, username)


 //     console.log(result)

      res.status(200).json(result)

    }catch(err) {
      console.log("Ошибка", err)
    }

}










module.exports.get_attachment_hist = async function(req, res) {


     let { id } = req.params;

 //    console.log(id)
 //    console.log(req.params)
  
   try {

      await pool.getPool; 

      const attachment_hist = await db.get_attachment_hist_by_id(id)

      res.setHeader('Content-Type', 'application/json');

 //    console.log(id)

      res.send(attachment_hist);

   } catch(err) {

     console.log('Ошибка ', err);
     
   }
}


module.exports.attachment_type_delete = async function(req, res) {

    let { id }= req.params


 //   console.log(id)
 //   username = req.params.username


    try {

      await pool.getPool;  

      const result = await db.attachment_type_delete(id)

      const { err_code, msg } = result.outBinds;



       console.log(err_code, msg);
 
      
    //  res.setHeader('Content-Type', 'application/json');
    //  res.send(err_code, msg);

      res.status(200).json({ err_code, msg })
  

    }catch(err) {
      console.log('Ошибка', err)
    }
}






module.exports.get_attachment_app_list_by_id = async function(req, res) {


  let { id } = req.params;

//  console.log(id)
//  console.log(req.params)

try {

   await pool.getPool; 

   const attachment_app = await db.get_attachment_app_list_by_id(id)

   res.setHeader('Content-Type', 'application/json');

//    console.log(id)

   res.send(attachment_app);

} catch(err) {

  console.log('Ошибка ', err);
  
}
}




module.exports.get_attachment_app_hist = async function(req, res) {


  let { id } = req.params;

//  console.log(id)
//  console.log(req.params)

try {

   await pool.getPool; 

   const attachment_hist = await db.get_attachment_hist_by_id(id)

   res.setHeader('Content-Type', 'application/json');

//    console.log(id)

   res.send(attachment_hist);

} catch(err) {

  console.log('Ошибка ', err);
  
}
}





module.exports.get_attachment_type_by_id = async function(req, res) {


  let { id } = req.params;

//  console.log(id)
//  console.log(req.params)

try {

   await pool.getPool; 

   const attachment_app = await db.get_attachment_type_by_id(id)

   res.setHeader('Content-Type', 'application/json');

//    console.log(id)

   res.send(attachment_app);

} catch(err) {

  console.log('Ошибка ', err);
  
}
}





module.exports.attachment_app_create = async function(req, res) {


  

  let { id,  application_id }  = req.body;


 try {

     
   await pool.getPool; 

   const result = await db.attachment_app_create(id, application_id)


   console.log(result)
   
   res.status(200).json(result.outBinds)

 } catch (err) {
   console.log('Ошибка', err);
 }


}







module.exports.attachment_app_delete = async function(req, res) {

  let { id }= req.params


  console.log(id)
//   username = req.params.username


  try {

    await pool.getPool;  

    const result = await db.attachment_app_delete(id)

    const { err_code, msg } = result.outBinds;



     console.log(err_code, msg);

    
  //  res.setHeader('Content-Type', 'application/json');
  //  res.send(err_code, msg);

    res.status(200).json({ err_code, msg })


  }catch(err) {
    console.log('Ошибка', err)
  }
}







module.exports.update_attachment_app = async function(req, res) {


  let { id }  = req.params; 

//     console.log(req.body)

  let {attachment_type,  application_id }  = req.body;

//     console.log(id)


 try{

   await pool.getPool; 


   const result = await db.attachment_app_update(id, attachment_type, application_id)


//     console.log(result)

   res.status(200).json(result)

 }catch(err) {
   console.log("Ошибка", err)
 }

}