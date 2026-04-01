<template>
  <div class="row">
  <div class="card mx-auto" style="width: 30rem;">
  <div class="card-header font-weight-bold text-center" style="background-color: #F0F8FF">
    Добавить
  </div>
  <div class="card-body">
    <form @submit="onSubmit">
        <div class="form-group">
        <label>Тип приложения</label>
        <select v-model="selected_app" class="form-control">
        <option required value="0">Выберите один из вариантов</option>
        <option value="-2">CRM</option>
        <option value="10">ACP</option>
      </select>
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
        id: this.$route.query,
        attachment_type: this.$route.params.id
        }
    },
    methods: {
      editElement(payload) {
      const path = `http://localhost:3000/api/attachment_app/edit/${this.id}`;
      axios.post(path, payload)
        .then((res) => {
          console.log(res.data.msg)
       //   alert(res.data.msg)
        })
        .catch((error) => {
          console.error(error);
          alert(error)
        });
      this.$router.go(-1)
    },
      onSubmit(evt) {
      evt.preventDefault();
      const payload = {
        id: this.$route.params.id,
        attachment_type: this.attachment_type,
        application_id: this.selected_app,
        username: this.$root.user.username
      };

      console.log(payload);
      this.editElement(payload);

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