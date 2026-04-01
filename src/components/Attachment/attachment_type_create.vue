<template>
  <div class="row">
  <div class="card mx-auto" style="width: 30rem;">
  <div class="card-header font-weight-bold text-center" style="background-color: #F0F8FF">
    Добавить
  </div>
  <div class="card-body">
    <form @submit="onSubmit">
    <div class="form-group">
        <label>Тип лица</label>
        <select v-model="selected" class="form-control">
        <option required value="0">Выберите один из вариантов</option>
        <option value="1"> Физ.лицо</option>
        <option value="2">Юр.лицо</option>
</select>
    </div>
        <div class="form-group">
        <label>Тип приложения</label>
        <select v-model="selected_app" class="form-control">
        <option required value="0">Выберите один из вариантов</option>
        <option value="-2">CRM</option>
        <option value="10">ACP</option>
      </select>
    </div>
  <div class="form-group">
    <label>Наименование</label>
    <input type="text" class="form-control" v-model="addElementForm.name">  
  </div>
  <div class="form-group">
    <label>Префикс</label>
    <input type="text" class="form-control" v-model="addElementForm.prefix" >
  </div>
    <div class="form-group">
    <label>Колличество</label>
    <input type="number" min= 0  max= 10 class="form-control" v-model="addElementForm.max_size" >
  </div>
    <div class="form-group">
    <label>Описание</label>
    <input type="text" class="form-control" v-model="addElementForm.description" >
  </div>
    <div class="form-group form-check">
    <input type="checkbox" v-model="addElementForm.is_required">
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
        selected_app: '',
        addElementForm: {
        name: '',
        max_size: 0,
        prefix: '',
        is_required: 0,
        description: ''
        },
        }
    },
    methods: {
      addElement(payload) {
      const path = 'http://localhost:3000/api/attachment_type/create';
      axios.post(path, payload)
        .then((res) => {
          console.log(res.data.msg)
          alert(res.data.msg)
        })
        .catch((error) => {
          console.error(error);
          alert(error)
        });
      this.$router.push('/attachment_type');
    },
      onSubmit(evt) {
      evt.preventDefault();
      if(this.addElementForm.is_required){
        this.is_required = 1;
      }else {
        this.is_required = 0;
      }
      const payload = {
        name: this.addElementForm.name,
        ms_Segment_group_id: this.selected,
        application_id: this.selected_app,
        prefix: this.addElementForm.prefix,
        max_size: this.addElementForm.max_size,
        is_required: this.is_required,
        description: this.addElementForm.description,
        username: this.$root.user.username
      };

      console.log(payload);
      this.addElement(payload);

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