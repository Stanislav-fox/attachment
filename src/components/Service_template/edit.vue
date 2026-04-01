<template>
  <div class="row">
  <div class="card mx-auto" style="width: 30rem;">
  <div class="card-header font-weight-bold text-center" style="background-color: #F0F8FF">
    Редактировать
  </div>
  <div class="card-body">
    <form @submit="onSubmitUpdate">
  <div class="form-group">
    <label>Наименование</label>
    <input type="text" class="form-control" v-model="editForm.name">  
  </div>
  <div class="form-group">
    <label>Официальное наименование</label>
    <input type="text" class="form-control" v-model="editForm.name_official" >
  </div>
    <div class="form-group form-check">
    <input type="checkbox" v-model="editForm.is_active">
    <label class="form-check-label" for="exampleCheck1">Признак активности</label>
    </div>
  <button type="submit" class="btn btn-primary">OK</button>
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
        editForm: {
        name: '',
        name_official: '',
        is_active: 0,
            },
        }
    },
    methods: {
      editService_template(payload) {
      let id = this.$route.query
      const path = `http://localhost:3000/api/service_template/update/${id}`;
      axios.post(path, payload)
        .then(() => {
        })
        .catch((error) => {
          console.error(error);
        });
        event.target.reset();
        this.$router.push('/service_template');
    },
      onSubmitUpdate(evt) {
      evt.preventDefault();
      if(this.editForm.is_active){
        this.editForm.is_active = 1;
      }else {
        this.editForm.is_active = 0;
      }

      const payload = {
        name: this.editForm.name,
        name_official: this.editForm.name_official,
        is_active: this.editForm.is_active,
        username: this.$root.user.username
      };


 //     console.log(payload)
      this.editService_template(payload);

    },
  }
}
</script>




<style scoped>

.row{
  padding-top: 10%
}

</style>