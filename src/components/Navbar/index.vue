<template>
<div>
<nav class="navbar navbar-expand-sm navbar-dark  fixed-top">
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
    <ul class="navbar-nav mr-auto">
        <li class="nav-item dropdown active">
        <a class="nav-link dropdown-toggle font-weight-normal" href="#" id="navbarDropdownMenuLink" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
            <font-awesome-icon icon="align-justify"></font-awesome-icon>
            &nbsp;
          Общие
        </a>
        <div class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
          <a class="dropdown-item" href="/service_template">Сервисный шаблон</a>
          <br>
          <a class="dropdown-item submenu">Влолжение</a>
          		<div class="dropdown-menu">

		         	<a class="dropdown-item" href="/attachment_type">Тип вложения</a>
          		</div>
          <hr>
          <a class="dropdown-item" @click.prevent="logoutUser">Logout</a>
        </div>
      </li>
    </ul>
  </div>
</nav>
</div> 
</template>






<script>
import { mapActions } from 'vuex'
export default {
/*  
  computed: {
    ...mapGetters(["isLoggedIn"])
  },
*/


  methods: {
    ...mapActions(['logout']),

    logoutUser(){
      this.logout();

    }
  },

}
</script>



<style scoped>


.dropdown-menu{
  width: 300px;
}

.navbar {
    background-color: black;
    line-height: 60%
}


.font-awesome-icon {
  font-size: 4em;
}



.dropdown-menu .dropdown-menu {

	top: auto;

	left: 100%;

	transform: translateY(-2rem);

}

.dropdown-item + .dropdown-menu {

	display: block;

	opacity: 0;

	transition: opacity .3s 1s;

}

.dropdown-item.submenu::after {

	content: '▸';

	margin-left: 175px;

}

.dropdown-item:hover + .dropdown-menu,

.dropdown-menu:hover {

	opacity: 1;

	transition: opacity .3s .1s;

}

</style>