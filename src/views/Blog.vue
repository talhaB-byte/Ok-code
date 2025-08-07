<template>
    <Nav/>
    
  <section class="blog-list">
    <h2>All Blog Posts</h2>

    <div v-if="posts.length === 0">No blog posts found.</div>

    <div v-for="post in posts" :key="post.id" class="blog-card">
      <h3>{{ post.title }}</h3>
      <p>{{ post.content.slice(0, 100) }}</p>
      <div class="actions">
        <button @click="editPost(post.id)">Edit</button>
        <button @click="deletePost(post.id)">Delete</button>
        <button @click="viewPost(post.id)">View</button>
      </div>
    </div>
        <router-link to="/addpost">
            <button>Add New Post</button>
        </router-link>
        <router-link to="/edit/:id">
            <button> Edit Post</button>
        </router-link>
        <router-link to="/delete/:id">
            <button>Delete Post</button>
        </router-link>
        <!-- <router-link to="/blogdetail/:id">
            <button>View Post</button>
        </router-link> -->
  </section>
  <Footer/>
</template>

<script>
import Nav from '@/components/Nav.vue';
import Footer from '@/components/Footer.vue'; 
import { getUser, isLoggedIn } from "@/utils/auth";
export default {
  name: 'Blog',
  components: {
    Nav,
    Footer
  },
data() {
  return {
    user: null,
    isLoggedin: false,
    posts: []
  };
},
mounted() {
  this.user = getUser();
  this.isLoggedin = isLoggedIn();
  this.fetchPosts();
},

  created() {
    this.fetchPosts();
  },
  methods: {
async fetchPosts() {
  try {
    const response = await fetch('http://localhost:3001/api/posts')
    // , {
    //   method: 'Post',
    //   headers: {
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify({
    //     transition: "LOAD_BLOG",
    //     data: { user_id }
    //   })

    // });
    const data = await response.json();
    // Get user_id from localStorage (same logic as AddPost)
    const user = JSON.parse(localStorage.getItem('user'));  
    const user_id = user && user.user ? user.user.id : null;
    // Filter posts for the logged-in user only     
    this.posts = user_id ? data.filter(post => post.user_id === user_id) : [];
  } catch (error) {
    console.error('Error fetching posts:', error);
  }
}
,
    editPost(id) {
      this.$router.push(`/edit/${id}`);
    },
      deletePost(id) {
      this.$router.push(`/delete/${id}`);
      this.posts = this.posts.filter(post => post.id !== id);
    },
    viewPost(id) {
      this.$router.push(`/blogdetail/${id}`);
    }
  },
  mounted() {
    this.fetchPosts();  
  }
};

</script>

<style scoped>
.blog-list {
  padding: 40px;
  background-color: #F9FAFB;
}
.blog-card {
  background: white;
  border: 1px solid #E0E0E0;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}
.actions {
  margin-top: 15px;
}
button {
  margin-right: 10px;
  padding: 8px 14px;
  border: none;
  background-color: #0e1069;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}
button:hover {
  background-color: #00ccff;
  color:#0e1069
}
</style>