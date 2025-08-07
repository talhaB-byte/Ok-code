<script>
import Home from './views/Home.vue';
import Nav from './components/Nav.vue';
import Footer from './components/Footer.vue';
import Blog from './views/Blog.vue';
import AddPost from './views/AddPost.vue';
import Login from './views/Login.vue';
import Signup from './views/Signup.vue';
import DeletePost from './views/DeletePost.vue';
export default {
  name: 'App',
  components:{
     Home,
     Nav,
     Blog,
     Footer,
     AddPost,
     Login,
     Signup,
     DeletePost
     
  },
}
</script>

<template>


<div id="app">
<router-view/>
</div>

  
  
</template>

<style>
body{
  margin: 0;
}
</style>