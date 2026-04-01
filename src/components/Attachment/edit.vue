<template>
  <div class="row">
  <div class="card mx-auto" style="width: 30rem;">
  <div class="card-header font-weight-bold text-center" style="background-color: #F0F8FF">
    Редактировать
  </div>
 <div class="card-body">
    <form @submit="onSubmitUpdate">
    <div class="form-group">
        <label>Тип лица</label>
        <select v-model="selected" class="form-control">
        <option required value="0">Выберите один из вариантов</option>
        <option value="1"> Физ.лицо</option>
        <option value="2">Юр.лицо</option>
</select>
    </div>
  <div class="form-group">
    <label>Наименование</label>
    <input type="text" class="form-control" v-model="addEditform.name">  
  </div>
  <div class="form-group">
    <label>Префикс</label>
    <input type="text" class="form-control" v-model="addEditform.prefix" >
  </div>
    <div class="form-group">
    <label>Колличество</label>
    <input type="number" min= 0  max= 10 class="form-control" v-model="addEditform.max_size" >
  </div>
    <div class="form-group">
    <label>Описание</label>
    <input type="text" class="form-control" v-model="addEditform.description" >
  </div>
    <div class="form-group form-check">
    <input type="checkbox" v-model="addEditform.is_required">
    <label class="form-check-label" for="exampleCheck1">Рекомендуемый</label>
    </div>
  <button type="submit" class="btn btn-primary">Добавить</button>
  <a href="/attachment_type" class="btn btn-danger" role="button">Отмена</a>
</form>
  </div>
</div>
  </div>
</template>




<script>
import axios from 'axios';
export default {
    data() {
        return {
        selected: '',
        addEditform: {
        name: '',
        max_size: 0,
        prefix: '',
        is_required: 0,
        description: ''
        },
        }
    },
    methods: {
      editAttachment_type(payload) {
      let id = this.$route.query
      console.log(id)
      const path = `http://localhost:3000/api/attachment_type/edit/${id}`;
      axios.post(path, payload)
        .then(() => {
        })
        .catch((error) => {
          console.error(error);
        });

        this.$router.push('/attachment_type');
    },
     onSubmitUpdate(evt) {
      evt.preventDefault();
      if(this.addEditform.is_required){
        this.is_required = 1;
      }else {
        this.is_required = 0;
      }
      const payload = {
        name: this.addEditform.name,
        ms_Segment_group_id: this.selected,
        prefix: this.addEditform.prefix,
        max_size: this.addEditform.max_size,
        is_required: this.is_required,
        description: this.addEditform.description
      };

      console.log(payload);
      this.editAttachment_type(payload);

      event.target.reset();
    },
  }
}
</script>




<style scoped>

.row{
  padding-top: 10%
}

</style>