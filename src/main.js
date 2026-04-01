// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import axios from 'axios'
import jwt_decode from 'jwt-decode'
import router from './router'
import store from './store'


import 'bootstrap';
import 'bootstrap/dist/css/bootstrap.css'




Vue.prototype.$https = axios;


const token = localStorage.getItem("token");

//const rtoken = token.replace("Bearer","");

//console.log(jwt_decode(rtoken))



if(token) {

  Vue.prototype.$https.defaults.headers.common['Authorization'] = token;

} 



import { library } from '@fortawesome/fontawesome-svg-core'
import { faTrash , faEdit, faEye, faBars, faPlus, faAlignJustify} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'


library.add(faTrash, faEdit, faEye, faBars, faPlus, faAlignJustify )



Vue.component('font-awesome-icon', FontAwesomeIcon)




Vue.config.productionTip = false

/* eslint-disable no-new */
new Vue({
  el: '#app',
  data() {
    return {
        token,
        user: {}
    }
  },
  token,
  store,
  router,
  components: { App },
  template: '<App/>',
  mounted() {
      let vm = this
      vm.user = jwt_decode(vm.token)

    //  console.log(vm.user)
  },
})
