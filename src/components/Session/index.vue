<template>
    <div class=container style="margin-top: 200px; margin-left: 400px; width: 400px;">
        <form @submit="onSubmit">
            <legend style="margin-rigth: 450px">Информационная шина</legend>
            <br>
            <div class='form-group text-center font-weight-bold'>
              <h5 class="font-weight-bold">Вход в систему</h5>
              <br>
         <!--       <label> Login</label> -->
                <input class='form-control' style="margin-bottom:10px" v-model="form.username" type="text" placeholder="Логин">
         <!--       <label> Password </label> -->
                <input class='form-control' v-model="form.password" type="password" placeholder="Пароль">
                <button class='btn btn-dark btn-inverse m-3' type="submit" style="line-height: 15px;"> Вход </button>
            </div>
        </form>
    </div>
</template>





<script>
  import { mapActions } from 'vuex'
  import axios from 'axios'
  export default {
    data() {
      return {
        form: {
          username: '',
          password: ''

        }

      }
    },
    methods: {
      ...mapActions(["login"]),

      onSubmit(evt) {
        evt.preventDefault()
    //  const path = `http://localhost:3000/api/auth_check`;
        const user = { 
          username: this.form.username,
          password: this.form.password,
        }
        
  //      console.log(user)

        this.login(user)
        .then(res => {
            if(res.data.success){
            //   console.log(res.data)
                this.$router.push("/service_template")
            //    console.log(vm.$token)
            } else {
         //   console.log(res)
            }
        }).catch(err =>{
          alert(err)
          console.log(err)
        })

        this.username = '';
        this.password = '';

        event.target.reset();
     }
  }
}

</script>


<style scoped>

.form-group{
  width: 260px;
  line-height: 20px;
}
.form-control {
  height: 25px;
}
  
.btn {
  background-color: black
}



</style>