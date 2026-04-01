const pool = require('../../db/index');
const db = require('../../db/service_template');
const path = require('path');
//const userName = process.env['USERPROFILE'].split(path.sep)[2];
//const loginId = path.join(userName);





module.exports.get_service_template_list = async function(req, res) {

  // console.log(JSON.stringify(req.headers["authorization"].replace("Bearer", "")));

      
  
    try {

      
        await pool.getPool; 
    
        const service_template = await db.get_service_template_list();

  //      res.setHeader('Content-type', 'application/json');
  //      res.send(service_template);

      res.status(200).json(service_template)
        
      } catch (err) {
        console.log('Ошибка', err);
      }

}




module.exports.post_service_template = async function(req, res) {



  let { name, name_official, is_active, username } = req.body;

  console.log(name, name_official, is_active, username);


  try {

      
    await pool.getPool; 

    const result = await db.service_template_create(name, name_official, is_active, username);

    console.log(result)
    
    res.status(200).json(result.outBinds)

  } catch (err) {
    console.log('Ошибка', err);
  }

  
}




module.exports.update_service_template = async function(req, res) {


     let { id }  = req.params; 

//     console.log(id)

     let { name, name_official, is_active, username } = req.body;

 //    console.log(id, name, name_official, is_active, username);


    try{

      await pool.getPool; 


      const result = await db.service_template_update(id, name, name_official, is_active, username)


 //     console.log(result)

      res.status(200).json(result)

    }catch(err) {
      console.log("Ошибка", err)
    }

}










module.exports.get_service_template_hist = async function(req, res) {


     let { id } = req.params;

     console.log(id)
     console.log(req.params)
  
   try {

      await pool.getPool; 

      const service_template_hist = await db.service_template_hist_by_id(id)

      res.setHeader('Content-Type', 'application/json');

 //    console.log(id)

      res.send(service_template_hist);

   } catch(err) {

     console.log('Ошибка ', err);
     
   }
}


module.exports.service_template_delete = async function(req, res) {

    let { id }= req.params

    let { username } =  req.body
     
    console.log(id)


    try {

      await pool.getPool;  

      const result = await db.service_template_delete(id, username);

      const { err_code, msg } = result.outBinds;



       console.log(err_code, msg);
 
      
    //  res.setHeader('Content-Type', 'application/json');
    //  res.send(err_code, msg);

      res.status(200).json({ err_code, msg })
  

    }catch(err) {
      console.log('Ошибка', err)
    }
}


