<template>
<div class="container">
  <div class='row'> 
    <div class='col-sm-10'>
        <br><br><br>
        <legend class='font-weight-bold text-center ' style="margin-left: 80px;">Сервисный шаблон </legend>
     </div>
    </div>
    <form id="search">
    <input name="query"   class="form-control" v-model="searchQuery" placeholder="Поиск...">
  </form>
  <demo-grid :data="service_template" :columns="gridColumns" :filter-key="searchQuery" :rows-per-page="15">
  </demo-grid>
 </div>
</template>

<script>
import Serv_filter from '../Service_template/service_template'
import axios from 'axios';
export default {
  data() {
    return {
      service_template: [],
      searchQuery: '',
      gridColumns: ['ID', 'NAME', 'NAME_OFFICIAL', 'IS_ACTIVE', 'CREATE_DATE_F', 'UPDATE_DATE_F', 'CREATE_USER'],
      selectedID: '',
    };
  },
  components: {
      'demo-grid': Serv_filter
  },
  methods: {
    getService_template() {
      const path = `http://localhost:3000/api/service_template`;
   //   console.log(this.searchQuery)
      axios.get(path)
        .then((res) => {
  //        console.log(res.data);
         this.service_template = res.data; 
         console.log(this.$root.user.username)       
        })
        .catch((error) => {
    //      console.error(error);
        });
    },
    sendInfo(item) {
      this.selectedUser = item;
  //    console.log(this.selectedUser)
    },
  },
  created() {
    this.getService_template();
  },
//  mounted() {
//    this.getService_template();
//  },
};
</script>



<style scoped>

.row {
    padding-top: 5%
}


#search{
  border-color:  lightgrey;
  width: 200px;
  height: 25px;
  padding-top: 10%
}


</style>