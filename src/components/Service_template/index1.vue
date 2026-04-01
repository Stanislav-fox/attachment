<template>
  <div class='container'>
    <div class='row'> 
      <div class='col-sm-10'>
        <br><br><br><br>
        <legend class='font-weight-bold text-center ' style="margin-left: 80px;"> Сервисный шаблон</legend>
        <br><br><br>
          <form>
             <input id="search"  class="form-control" type="text" v-model="search" placeholder="Поиск">
          </form>
          <br><br><br>
        <router-link :to="{ name: 'Service_template_create' }"> 
          <button class='btn text-body border'><font-awesome-icon icon="plus"></font-awesome-icon> </button>
        </router-link>
        <br><br><br><br><br>


        <table class='table table-bordered table-condensed table-hover' style="width: 1150px" align="center">
          <thead style="background-color: #F0F8FF">
            <tr class='color-header2'>
              <th scope="col"> Управление </th>
              <th scope="col"> ID </th>
              <th scope="col"> Наименование </th>
              <th scope="col"> Официальное наименование </th>
              <th scope="col"> Признак активности </th>
              <th scope="col"> Дата создания </th>
              <th scope="col"> Дата изменения </th>
              <th scope="col"> Пользователь-создатель </th>
            </tr>
          </thead>
            <tbody>
              <tr v-for="rows in filterServiceTemplate" :key="rows.ID">
              <td> 
                  <div class="btn-group btn-group-sm " role="group" aria-label="Basic example">
                      <router-link :to="{ name: 'Service_template_edit', query: rows.ID }">
                        <button type="button" class="btn text-info border"> 
                        <font-awesome-icon icon="edit"></font-awesome-icon> 
                        </button>
                      </router-link>
                    <router-link :to="{ name: 'Service_template_delete', query: rows.ID }">
                        <button type="button" class="btn text-info border"> 
                        <font-awesome-icon icon="trash"></font-awesome-icon> 
                        </button>
                    </router-link>
                    <router-link :to="{ name: 'Service_template_history', query: rows.ID }">
                        <button type="button" class="btn text-info border">
                            <font-awesome-icon icon="eye"></font-awesome-icon>  
                        </button>
                    </router-link>
                  </div>                
               </td>
               <td> {{ rows.ID}} </td>
               <td> {{ rows.NAME }} </td>
               <td> {{ rows.NAME_OFFICIAL}} </td>
               <td> {{ rows.IS_ACTIVE}} </td>
               <td> {{ rows.CREATE_DATE_F}} </td>
               <td> {{ rows.UPDATE_DATE_F}} </td>
               <td> {{ rows.CREATE_USER}} </td>
              </tr>
            </tbody>
        </table>
      </div>
    </div>
</div>
</template>

<script>
import axios from 'axios';
export default {
  data() {
    return {
      service_template: [],
      search: '',
      addElementForm: {
        name: '',
        name_official: '',
        is_active: 0,
      },
      selectedID: '',
    };
  },
  methods: {
    getService_template() {
      const path = `http://localhost:3000/api/service_template`;
      axios.get(path)
        .then((res) => {
 //         console.log(res.data);
         this.service_template = res.data;        
        })
        .catch((error) => {
          console.error(error);
        });
        console.log(this.$user)
    },
    sendInfo(item) {
      this.selectedUser = item;
      console.log(this.selectedUser)
    },
  },

  computed: {
    filterServiceTemplate: function(){
      return this.service_template.filter((rows) => { 
          return rows.NAME.match(this.search)
        })
    }       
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

legend{
  padding-top: 15px
}


#search{
  border-color:  lightgrey;
  width: 200px;
  height: 25px;
}

.table {
  padding: 10px;
}

.font-awesome-icon {
  font-size: 30px;
}

</style>