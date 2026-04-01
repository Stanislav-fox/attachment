<template>
  <div class="container">
    <div class='row'> 
      <div class='col-sm-10'>
        <legend class='font-weight-bold text-center ' style="margin-left: 80px;"> История изменений приложения</legend>
    <br><br><br>
     </div>
    </div>
        <router-link :to="{ name: 'Attachment_detail'}"><button class="btn btn-info btn-sm"> Назад </button></router-link>
        <br><br><br>
  <history-grid :data="attachment_app_hist"  :hist_id= id :columns="gridColumns">
  </history-grid>
  </div>
</template>

<script>
import App_hist_filter from '../Attachment/attachment_app_hist_filter';
import axios from 'axios';
export default {
  data() {
    return {
      attachment_app_hist: [],
      id: this.$route.params.id,
      gridColumns: ['ID', 'ATTACHMENT_TYPE_ID', 'APPLICATION_ID', 'CREATE_DATE_F', 'UPDATE_DATE_F',  'CREATE_USER', 'UPDATE_USER'],
    };
  },
  components: {
    'history-grid': App_hist_filter,
  },
  methods: {
    getAttachment_type_hist() {
      console.log(this.$route.params.id)
      const path = `http://localhost:3000/api/attachment_app_hist/${this.$route.params.id}`;
      axios.get(path)
        .then((res) => {
          console.log(res.data)
          this.attachment_app_hist = res.data;    
        })
        .catch((error) => {
          console.error(error);
        });
    },
  },
    watch: {
      '$route'(to) {
         console.log(`${this.route.params.id}`)
       },
    },
  created() {
    this.getAttachment_type_hist();
  },
}


</script>



<style scoped>

.container {
    padding-top: 15%
}


</style>