import Vue from 'vue'
import Router from 'vue-router'


Vue.use(Router)


let routes = []




//const Login = () => import('../components/Session/index.vue');
//routes.push({ path: '/login', component: Login });



//const Dashboard = () => import('../components/Navbar/Dashboard.vue');
//routes.push({ path: '/nav', component: Dashboard});


const Service_template = () => import('../components/Service_template/index.vue');
const Service_template_create = () => import('../components/Service_template/create.vue');
const Service_template_delete = () => import('../components/Service_template/delete.vue');
const Service_template_edit = () => import('../components/Service_template/edit.vue');
const Service_template_history = () => import('../components/Service_template/history.vue');
routes.push({ path: '/service_template', name: 'Service_template', component: Service_template, props: true})
routes.push ({ path: '/service_template/create', name: 'Service_template_create', component: Service_template_create })
routes.push({ path: '/service_template/delete', name: 'Service_template_delete', component: Service_template_delete})
routes.push({ path: '/service_template/service_edit', name: 'Service_template_edit', component: Service_template_edit })
routes.push({ path: '/service_template/history', name: 'Service_template_history', component: Service_template_history, props: true })




const Attachment_page = () => import('../components/Attachment/index.vue');
const Attachment_type_create = () => import('../components/Attachment/attachment_type_create.vue');
const Attachment_type_history = () => import('../components/Attachment/history.vue');
const Attachment_type_edit = () => import('../components/Attachment/edit.vue');
const Attachment_type_delete = () => import('../components/Attachment/delete.vue');
const Attachment_detail = () => import('../components/Attachment/attachment_detail.vue');
const Attachment_app_history = () => import('../components/Attachment/attachment_app_hist.vue');
const Attachment_app_create = () => import('../components/Attachment/attachment_app_create.vue');
const Attachment_app_delete = () => import('../components/Attachment/attachment_app_delete.vue');
const Attachment_app_edit = () => import('../components/Attachment/attachment_app_edit.vue');
routes.push({ path: '/attachment_type', name: 'Attachment_page', component: Attachment_page , props: true });
routes.push({ path: '/attachment_type/create',  name: 'Attachment_type_create', component: Attachment_type_create});
routes.push({ path: '/attachment_type/history/:id', name: 'Attachment_type_history',  component:Attachment_type_history, props:true });
routes.push({ path: '/attachment_type/edit', name: 'Attachment_type_edit', component: Attachment_type_edit});
routes.push({ path: '/attachment_type/delete', name: 'Attachment_type_delete', component: Attachment_type_delete});
routes.push({ path: '/attachment_type/:id/detail/', name: 'Attachment_detail', component: Attachment_detail });

routes.push({ path: '/attachment_type/:id/detail/app/create', name: 'Attachment_app_create', component: Attachment_app_create});
routes.push({ path: '/attachment_type/:id/detail/app/edit', name: 'Attachment_app_edit', component: Attachment_app_edit });
routes.push({ path: '/attachment_type/:id/detail/app/delete', name: 'Attachment_app_delete', component: Attachment_app_delete });
routes.push({path: '/attachment_type/:id/detail/app/history', name: 'Attachment_app_history', component: Attachment_app_history });







export default new Router({
  mode: 'history',
  routes
})
