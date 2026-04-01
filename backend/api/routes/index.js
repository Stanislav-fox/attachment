const passport = require('passport');
const router = require('express').Router();



const users= require('../controllers/users');
const users_list = require('../controllers/users');




router.post('/users/login', users.auth)

//router.get('/users', users_list.get_users_list);
router.post('/auth_check', users.get_check);





const serv_temp_page = require('../controllers');
const serv_temp_update = require('../controllers')
const serv_temp_hist_page = require('../controllers');
const serv_temp_delete = require('../controllers');
const serv_temp_post = require('../controllers');




const authenticate = passport.authenticate('jwt', {session: false})


router.post('/service_template/update/:id', authenticate, serv_temp_update.update_service_template);
router.get('/service_template', authenticate, serv_temp_page.get_service_template_list);
router.post('/service_template', authenticate, serv_temp_post.post_service_template);
router.get('/service_template_hist/:id', authenticate, serv_temp_hist_page.get_service_template_hist);
router.delete('/service_template/delete/:id', authenticate, serv_temp_delete.service_template_delete);






const attachment_type_page = require('../controllers/attachment_type');


router.get('/attachment_type', authenticate, attachment_type_page.get_attachment_type_list);
router.post('/attachment_type/create', authenticate, attachment_type_page.attachment_type_test_create);
router.get('/attachment_type_hist/:id', authenticate, attachment_type_page.get_attachment_hist);
router.post('/attachment_type/edit/:id', authenticate, attachment_type_page.update_attachment_type);
router.delete('/attachment_type/delete/:id', authenticate, attachment_type_page.attachment_type_delete);
router.get('/attachment_app/:id',  authenticate, attachment_type_page.get_attachment_app_list_by_id);
router.get('/attachment_app_hist/:id', authenticate, attachment_type_page.get_attachment_app_list_by_id);
router.get('/attachment_type/:id', authenticate, attachment_type_page.get_attachment_type_by_id);


router.post('/attachment_app/create', authenticate, attachment_type_page.attachment_app_create);
router.post('/attachment_app/edit/:id', authenticate, attachment_type_page.update_attachment_app);
router.delete('/attachment_app/delete/:id', authenticate, attachment_type_page.attachment_app_delete);


module.exports = router;