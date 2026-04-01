<template>
  <div class="container">
    <div class='row'> 
      <div class='col-sm-10'>
        <legend class='font-weight-bold text-center ' style="margin-left: 80px;"> История изменений</legend>
    <br><br><br>
     </div>
    </div>
        <router-link :to="{ name: 'Service_template'}"><button class="btn btn-info btn-sm"> Назад </button></router-link>
        <br><br><br>
  <history-grid :data="service_template_hist"  :hist_id= id :columns="gridColumns">
  </history-grid>
  </div>
</template>

<script>
import history_filter from '../Service_template/history_filter'
import axios from 'axios';
export default {
  data() {
    return {
      service_template_hist: [],
      id: this.$route.query,
      gridColumns: ['ID', 'NAME', 'NAME_OFFICIAL', 'IS_ACTIVE', 'CREATE_DATE_F', 'CREATE_USER', 'SYSTEM_ACTION_ID'],
    };
  },
  components: {
    'history-grid': history_filter
  },
  methods: {
    getService_template_hist() {
      console.log(this.id)
      const path = `http://localhost:3000/api/service_template_hist/${this.id}`;
      axios.get(path)
        .then((res) => {
          this.service_template_hist = res.data;    
        })
        .catch((error) => {
          console.error(error);
        });
    },
  },
  created() {
    this.getService_template_hist();
  },
}


</script>



<style scoped>

.container {
    padding-top: 15%
}


</style>