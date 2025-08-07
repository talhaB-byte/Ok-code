<template>
    <Nav/>
    <div class="background">
        <section class="blog-details" v-if="post">
            <h2>{{ post.title }}</h2>
            <p>{{ post.content }}</p>
        </section>
    </div>
    <Footer/>
</template>

<script>
import axios from 'axios';
import Nav from '@/components/Nav.vue';
import Footer from '@/components/Footer.vue';
export default {
    name: 'BlogDetail', 
    components: {
        Nav,
        Footer
    },
  data() {
    return {
      post: null,
    };
  },
  created() {
    const blogid = this.$route.params.id;
    axios.get(`http://localhost:3001/api/posts/user/${blogid}`)
      .then(res => {
        // ✅ FIX: extract the first post from the array
        if (Array.isArray(res.data) && res.data.length > 0) {
          this.post = res.data[0];
        } else {
          console.warn("No post found for this ID.");
        }
      })
      .catch(err => {
        console.error("Error loading blog post:", err);
      });
  }
};
</script>
<style scoped>
.background {
   background: linear-gradient(-45deg, #ff6ec4, #7873f5, #5ee7df, #b490ca);
  
  animation: gradientBG 15s ease infinite;
  
  padding: 20px
  
}   
.blog-details {
  max-width: 800px;
  margin: 60px auto;
  padding: 40px;
  background-color: #ffffff;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  transition: all 0.3s ease;
}

.blog-details:hover {
  transform: translateY(-5px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

.blog-details h2 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 20px;
  line-height: 1.3;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 10px;
}

.blog-details p {
  font-size: 1.15rem;
  line-height: 1.8;
  color: #444;
  white-space: pre-line; /* Preserve line breaks */
}

/* Optional Responsive Tweak */
@media (max-width: 600px) {
  .blog-details {
    padding: 20px;
    margin: 30px 15px;
  }

  .blog-details h2 {
    font-size: 2rem;
  }

  .blog-details p {
    font-size: 1rem;
  }
}
</style>
