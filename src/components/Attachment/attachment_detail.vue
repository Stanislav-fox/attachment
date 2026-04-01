<template>
    <div class="container">
<nav>
    <a href="/attachment_type" class="btn btn-primary" role="button">Назад к списку</a>
    <br><br>
  <div class="nav nav-tabs" id="nav-tab" role="tablist">
    <a class="nav-item nav-link active"  id="nav-home-tab" data-toggle="tab" href="#nav-home" role="tab" aria-controls="nav-home" aria-selected="true">Детально</a>
    <a class="nav-item nav-link" id="nav-profile-tab" data-toggle="tab" href="#nav-profile" role="tab" aria-controls="nav-profile" aria-selected="false">Приложение</a>
    <a class="nav-item nav-link" id="nav-contact-tab" data-toggle="tab" href="#nav-contact" role="tab" aria-controls="nav-contact" aria-selected="false">История</a>
</div>
</nav>
<div class="tab-content" id="nav-tabContent">

<div class="tab-pane fade show active form-group" id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab">   
  
  <div >
     <table v-for="row in attachment_type">
    <tr><td align="right" style=" padding: 5px 0px;">ID :</td><td align="left" style="padding: 5px 0px;">
 <input type="text" class="form-control"  style="height: 28; width: 200; " disabled :value="row.ID" /> 
	   </td></tr>	
         <tr><td align="right" style=" padding: 5px 0px;">MS_SEGMENT_GROUP_ID :</td><td align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-name" autocomplete="off" disabled type="text" :value="row.MS_SEGMENT_GROUP_ID" style="height: 28; width: 600;" />
    </td></tr>
    <tr><td align="right" style=" padding: 5px 0px;">Наименование :</td><td align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-name" autocomplete="off" disabled type="text" :value="row.NAME" style="height: 28; width: 600;" />
    </td></tr>

    <tr><td align="right" style=" padding: 5px 0px;"> Префикс :</td><td  align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-organization_department_name" autocomplete="off" disabled type="text"   :value="row.PREFIX" style="height: 28; width: 600;"  />
    </td></tr>

    <tr><td align="right" style=" padding: 5px 0px;"> Макс.колво :</td><td  align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-organization_department_name" autocomplete="off" disabled type="text"   :value="row.MAX_SIZE" style="height: 28; width: 600;"  />
    </td></tr>

    <tr><td align="right" style=" padding: 5px 0px;"> Необходимый :</td><td  align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-organization_department_name" autocomplete="off" disabled type="text" :value="row.IS_REQUIRED" style="height: 28; width: 600;"  />
    </td></tr>

    <tr><td align="right" style=" padding: 5px 0px;"> Описание :</td><td  align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-organization_department_name" autocomplete="off" disabled type="text" :value="row.DESCRIPTION" style="height: 28; width: 600;"  />
    </td></tr>


    <tr><td align="right" style=" padding: 5px 0px;"> Дата создания :</td><td  align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-organization_department_name" autocomplete="off" disabled type="text" :value="row.CREATE_DATE_F" style="height: 28; width: 600;"  />
    </td></tr>

    <tr><td align="right" style=" padding: 5px 0px;"> Дата обновления :</td><td  align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-organization_department_name" autocomplete="off" disabled type="text" :value="row.UPDATE_DATE_F" style="height: 28; width: 600;"  />
    </td></tr>

    <tr><td align="right" style=" padding: 5px 0px;"> Пользователь-создатель :</td><td  align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-organization_department_name" autocomplete="off" disabled type="text" :value="row.CREATE_USER" style="height: 28; width: 600;"  />
    </td></tr>

    <tr><td align="right" style=" padding: 5px 0px;"> Пользователь-редактор :</td><td  align="left" style="padding: 5px 0px;">
      <input class="form-control" id="add-organization_department_name" autocomplete="off" disabled type="text" :value="row.UPDATE_USER" style="height: 28; width: 600;"  />
    </td></tr>

      <router-link :to="{ name: 'Attachment_app_edit', query: row.ID}">
          <button type="button" class="btn btn-primary border">
            Редактировать 
          </button>
          </router-link>
          <router-link :to="{ name: 'Attachment_app_delete', query: row.ID }">
          <button type="button" class="btn btn-danger border">
            Удалить 
          </button>
      </router-link>

<!--

    <a href="/attachment_type/edit" title="Редактировать"  class="btn btn-info" style="color:#ffffff; text-decoration:none"> Редактировать</a>
 
		 <a href="/attachment_type/delete" title="Удалить"   class="btn btn-danger" style="color:#ffffff; text-decoration:none"> Удалить</a>
-->

		</table>
		<br>
	</div>

</div>
<!--
    <div class="jumbotron">
            <form>
    <div class="form-group">
        <strong>Тип лица</strong>
        <select  class="form-control">
        <option required value="0">Выберите один из вариантов</option>
        <option value="1"> Физ.лицо</option>
        <option value="2">Юр.лицо</option>
</select>
    </div>
  <div class="form-group">
    <strong>Наименование</strong> 
    <input type="text" class="form-control">  
  </div>
  <div class="form-group">
    <strong>Префикс</strong>
    <input type="text" class="form-control">
  </div>
    <div class="form-group">
    <strong>Колличество</strong>
    <input type="number" min= 0  max= 10 class="form-control" >
  </div>
    <div class="form-group">
    <strong>Описание</strong>
    <input type="text" class="form-control"  >
  </div>
    <div class="form-group form-check">
    <input type="checkbox" >
    <label class="form-check-label" for="exampleCheck1">Рекомендуемый</label>
    </div>
  <button type="submit" class="btn btn-primary">Добавить</button>
  <a href="/attachment_type" class="btn btn-danger" role="button">Отмена</a>
</form>
    </div>
</div>
-->
  <div class="tab-pane fade" id="nav-profile" role="tabpanel" aria-labelledby="nav-profile-tab">
      <attach-grid :data="attachment_app"  :hist_id= id :columns="gridColumns">
      </attach-grid>
  </div>
  <div class="tab-pane fade" id="nav-contact" role="tabpanel" aria-labelledby="nav-contact-tab">
        <history-grid :data="attachment_type_hist"  :hist_id= id :columns="gridHistColumns">
  </history-grid>
  </div>
</div>
    </div>
</template>




<script>
import Attach_filter from '../Attachment/attachment_app';
import history_filter from '../Attachment/history_filter';
import axios from 'axios';
export default {
  data() {
    return {
      attachment_app: [],
      attachment_type: [],
      attachment_app_hist: [],
      attachment_type_hist: [],
      id: this.$route.query,
      gridAppHist: ['ATTACHMENT_TYPE_ID', 'APPLICATION_ID', 'SYSTEM_ACTION_ID', 'CREATE_DATE_F', 'CREATE_USER'],
      gridColumns: ['ID', 'ATTACHMENT_TYPE_ID', 'APPLICATION_ID',  'CREATE_DATE_F', 'UPDATE_DATE_F', 'CREATE_USER', 'UPDATE_USER'],
      gridHistColumns: ['ATTACHMENT_TYPE_ID', 'MS_SEGMENT_GROUP_ID', 'NAME', 'PREFIX', 'MAX_SIZE', 'IS_REQUIRED', 'DESCRIPTION', 'CREATE_DATE_F', 'UPDATE_DATE_F', 'CREATE_USER', 'UPDATE_USER', 'SYSTEM_ACTION_ID'],
    };
  },
  components: {
    'attach-grid' : Attach_filter, 
    'history-grid': history_filter,
  },
  methods: {
    getAttachment_type_hist() {
      console.log(this.$route.params.id)
      console.log(this.$route.params)
      const path = `http://localhost:3000/api/attachment_type_hist/${this.$route.params.id}`;
      axios.get(path)
        .then((res) => {
          this.attachment_type_hist = res.data;    
        })
        .catch((error) => {
          console.error(error);
        });
    },

    getAttachment_type_list_by_id() {
      console.log(this.$route.params.id)
      console.log(this.$route.params)
      const path = `http://localhost:3000/api/attachment_type/${this.$route.params.id}`;
      axios.get(path)
        .then((res) => {
          console.log(res.data)
          this.attachment_type = res.data;    
        })
        .catch((error) => {
          console.error(error);
        });
    },

    getAttachment_app_list() {
      console.log(this.$route.params.id)
      const path = `http://localhost:3000/api/attachment_app/${this.$route.params.id}`;
      axios.get(path)
        .then((res) => {
    //      console.log(res.data)
          this.attachment_app = res.data;    
        })
        .catch((error) => {
          console.error(error);
        });
    },
  getAttachment_app_hist() {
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
    this.getAttachment_app_list();
    this.getAttachment_type_list_by_id();
  },
}


</script>





<style scoped>

.container {
    padding-top: 10%
}


.table {
    background-color: rgb(253, 253, 253);
    border-collapse: inherit;
    max-width: 100%;
    background-color: transparent;
    border-collapse: collapse;
    border-spacing: 0;
}


.nav-tabs {
    border-bottom: 1px solid rgb(76, 145, 201);
}
</style>