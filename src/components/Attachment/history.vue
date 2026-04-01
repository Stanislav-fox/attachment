<template>
  <div class="container">
    <div class='row'> 
      <div class='col-sm-10'>
        <legend class='font-weight-bold text-center ' style="margin-left: 80px;"> История изменений</legend>
    <br><br><br>
     </div>
    </div>
        <router-link :to="{ name: 'Attachment_page'}"><button class="btn btn-info btn-sm"> Назад </button></router-link>
        <br><br><br>
  <history-grid :data="attachment_type_hist"  :hist_id= id :columns="gridColumns">
  </history-grid>
  </div>
</template>

<script>
import history_filter from '../Attachment/history_filter'
import axios from 'axios';
export default {
  data() {
    return {
      attachment_type_hist: [],
      id: this.$route.query,
      gridColumns: ['ATTACHMENT_TYPE_ID', 'MS_SEGMENT_GROUP_ID', 'NAME', 'PREFIX', 'MAX_SIZE', 'IS_REQUIRED', 'DESCRIPTION', 'CREATE_DATE_F', 'UPDATE_DATE_F', 'CREATE_USER', 'UPDATE_USER', 'SYSTEM_ACTION_ID'],
    };
  },
  components: {
    'history-grid': history_filter
  },
  methods: {
    getAttachment_type_hist() {
      console.log(this.$route.params.id)
      const path = `http://localhost:3000/api/attachment_type_hist/${this.$route.params.id}`;
      axios.get(path)
        .then((res) => {
          this.attachment_type_hist = res.data;    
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