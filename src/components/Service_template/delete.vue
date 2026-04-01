<template>
  <div class="row">
  <div class="card mx-auto" style="width: 15rem;">
  <div class="card-header font-weight-bold text-center" style="background-color: #F0F8FF">
    Удаление
  </div>
  <div class="card-body">
    <form @submit="onDeleteService">
  <button type="submit" class="btn btn-danger">Удалить</button>
  <a href="/service_template" class="btn btn-secondary" role="button">Отмена</a>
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
      id: this.$route.query,
    }
  },
  methods: {
    removeService_template() {
      console.log(this.id)
      const path = `http://localhost:3000/api/service_template/delete/${this.id}`;
      console.log()
      axios.delete(path, { data: { username: this.$root.user.username } })
        .then((res) => {
          console.log(res.data)
          alert(res.data.msg)
        })
        .catch((error) => {
          console.error(error);

        });
     event.target.reset();

     this.$router.push('/service_template');
    },
      onDeleteService(evt) {
      evt.preventDefault();
      this.removeService_template();
      
    },
  }
}
</script>



<style scoped>

.row{
  padding-top: 10%
}

</style>