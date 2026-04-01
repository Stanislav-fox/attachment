<template>
  <div class="row">
  <div class="card mx-auto" style="width: 30rem;">
  <div class="card-header font-weight-bold text-center" style="background-color: #F0F8FF">
    Добавить
  </div>
  <div class="card-body">
    <form @submit="onSubmit">
  <div class="form-group">
    <label>Наименование</label>
    <input type="text" class="form-control" v-model="addElementForm.name">  
  </div>
  <div class="form-group">
    <label>Официальное наименование</label>
    <input type="text" class="form-control" v-model="addElementForm.name_official" >
  </div>
    <div class="form-group form-check">
    <input type="checkbox" v-model="addElementForm.is_active">
    <label class="form-check-label" for="exampleCheck1">Признак активности</label>
    </div>
  <button type="submit" class="btn btn-primary">Добавить</button>
  <a href="/service_template" class="btn btn-danger" role="button">Отмена</a>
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
        addElementForm: {
        name: '',
        name_official: '',
        is_active: 0
            },
        }
    },
    methods: {
      addElement(payload) {
      const path = 'http://localhost:3000/api/service_template';
      axios.post(path, payload)
        .then((res) => {
          console.log(res.data.msg)
          console.log(this.$root.user.username)  
          alert(res.data.msg)
        })
        .catch((error) => {
          console.error(error);
          alert(error)
        });
      this.$router.push('/service_template');
    },
      onSubmit(evt) {
      evt.preventDefault();
      if(this.addElementForm.is_active){
        this.is_active = 1;
      }else {
        this.is_active = 0;
      }
      const payload = {
        name: this.addElementForm.name,
        name_official: this.addElementForm.name_official,
        is_active: this.is_active,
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