const db = require('../../db/users');
const path = require('path');
const jwt = require('jsonwebtoken');
//const userName = process.env['USERPROFILE'].split(path.sep)[2];
//const loginId = path.join(userName);



const SecretKey = process.env.SECRET_KEY



/*

module.exports.users_create = async function(req, res) {

        console.log(req.body);


  
        try {

            await db.getPool();


            await db.system_users.create()



        } catch(err) {
            console.log('Ошибка ', err);
        }

*/        




module.exports.get_check = async function(req, res) {

    

    let { username,  password } = req.body;


    console.log(username, password)


    try { 

        await  db.getPool();

        const result = await db.system_user_check(username, password)

        

        let user = result.outBinds;


        console.log(user)

        payload = {
            user: user
          };

          let packet = JSON.stringify({user: { id : user.out_id, name: user.out_username },
            token: jwt.sign(payload, SecretKey, {expiresIn: 60})})

        

        console.log(packet);

        res.cookie('cookietmp');
        res.send(packet)

    } catch(err){

        console.log('Ошибка ', err);
    }


//    res.send(user);
}




module.exports.get_users_list = async function(req, res) {


    try {

      
        await db.getPool(); 
    
        const users_list = await db.get_system_user_list();

        res.setHeader('Content-type', 'application/json');
        res.send(users_list);
        
      } catch (err) {
        console.log('Ошибка', err);
      }

}




module.exports.auth = async function(req, res) {
      
    await db.getPool(); 

    let username = req.body.username
    let password = req.body.password


    console.log(username, password)

    db.system_user_check(username, password).then(user => {
        console.log(user.outBinds)
        if(user.outBinds.out_id == null | user.outBinds.msg == 'incorrect password') {
           console.log(user.outBinds.err_code)
             res.status(404).json({
                msg: 'Пользователь не найден.',
                success: false })
        } else { 
            const payload = {
                id: user.outBinds.out_id,
                username: user.outBinds.out_username,
                role: user.outBinds.out_role,
                err_code: user.outBinds.err_code,
                msg: user.outBinds.msg
            }

 //      console.log(payload);   
    
        jwt.sign(payload, SecretKey, {
            expiresIn: 604800
        }, (err, token) => {
            res.status(200).json({
                success: true,
                token: `Bearer ${token}`,
                user: user.outBinds,
                msg: "Токен создан"
            })
        }) }
})
}