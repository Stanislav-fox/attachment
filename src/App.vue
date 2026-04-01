<template>
  <div id="app">
    <navbar v-show="isLoggedIn"></navbar> 
    <div class="container">
    <session v-show="!isLoggedIn"></session> 
    <router-view v-show="isLoggedIn"/>
    </div>
  </div>
</template>

<script>
import Session from './components/Session/index'
import { mapGetters } from 'vuex'
import Navbar from '@/components/Navbar/index'
export default {
  name: 'App',
  components: {
    Navbar,
    Session
  },
  computed: {
    ...mapGetters(["isLoggedIn"])
  },
}
</script>

<style>
#app {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}
</style>
