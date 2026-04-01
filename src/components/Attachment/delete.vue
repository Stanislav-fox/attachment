<template>
  <div class="row">
  <div class="card mx-auto" style="width: 15rem;">
  <div class="card-header font-weight-bold text-center" style="background-color: #F0F8FF">
    Удаление
  </div>
  <div class="card-body">
    <form @submit="onDeleteService">
  <button type="submit" class="btn btn-danger">Удалить</button>
  <a href="/attachment_type" class="btn btn-secondary" role="button">Отмена</a>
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
    removeAttachment_type() {
      console.log(this.id)
      const path = `http://localhost:3000/api/attachment_type/delete/${this.id}`;
      axios.delete(path)
        .then((res) => {
          console.log(res.data)
          alert(res.data.msg)
        })
        .catch((error) => {
          console.error(error);

        });

     this.$router.push('/attachment_type');
    },
      onDeleteService(evt) {
      evt.preventDefault();
      this.removeAttachment_type();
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