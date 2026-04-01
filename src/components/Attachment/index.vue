<template>
<div class="container">
  <div class='row'> 
    <div class='col-sm-10'>
        <br><br><br>
        <legend class='font-weight-bold text-center ' style="margin-left: 80px;">Тип влолжения </legend>
     </div>
    </div>
    <form id="search">
    <input name="query"   class="form-control" v-model="searchQuery" placeholder="Поиск...">
  </form>
  <demo-grid :data="attachment_type" :columns="gridColumns" :filter-key="searchQuery" :rows-per-page="15">
  </demo-grid>
 </div>
</template>

<script>
import Attach_filter from '../Attachment/attachment_type';
import axios from 'axios';
export default {
  data() {
    return {
      attachment_type: [],
      searchQuery: '',
      gridColumns: ['ID', 'MS_SEGMENT_GROUP_ID', 'NAME', 'PREFIX',  'MAX_SIZE', 'IS_REQUIRED',  'DESCRIPTION', 'CREATE_DATE_F', 'UPDATE_DATE_F', 'CREATE_USER', 'UPDATE_USER'],
      selectedID: '',
    };
  },
  components: {
      'demo-grid': Attach_filter
  },
  methods: {
    getGet_Attachment_type() {
      const path = `http://localhost:3000/api/attachment_type`;
   //   console.log(this.searchQuery)
      axios.get(path)
        .then((res) => {
  //       console.log(res.data);
         this.attachment_type = res.data;        
        })
        .catch((error) => {
          console.error(error);
        });
    },
    sendInfo(item) {
      this.selectedUser = item;
      console.log(this.selectedUser)
    },
  },
  created() {
    this.getGet_Attachment_type();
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