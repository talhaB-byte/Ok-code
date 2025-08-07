<template>
  <div class="background">
    <section class="edit-post">
      <h2>Edit Blog Post</h2>

      <form v-if="postLoaded" @submit.prevent="updatePost">
        <div class="form-group">
          <label for="title">Title</label>
          <input type="text" id="title" v-model="title" required />
        </div>

        <div class="form-group">
          <label for="author">Author</label>
          <input type="text" id="author" v-model="author" required />
        </div>

        <div class="form-group">
          <label for="content">Content</label>
          <textarea id="content" rows="6" v-model="content" required></textarea>
        </div>


        <button type="submit">Update Post</button>
      </form>

      <p v-else>Loading post...</p>
    </section>
  </div>
</template>


<script>
export default {
  name: "EditPost",
  components: {
    Nav: () => import('@/components/Nav.vue'),
    Footer: () => import('@/components/Footer.vue')
  },
  data() {
    return {
      title: "",
      content: "",
      postLoaded: false,
      author: "",
      id: null // Store the post ID for updating
      
    };
  },
  created() {
    this.fetchPost();
  },
  methods: {
    async fetchPost() {
      const id = this.$route.params.id;
      const res = await fetch(`http://localhost:3001/api/posts/${id}`);
      const post = await res.json();
      this.title = post.title;
      this.content = post.content;
      this.author = post.author; // Assuming author is part of the post data
      this.id = post.id; // Store the post ID for updating
      this.postLoaded = true;
    },
  async updatePost() {
    const id = this.$route.params.id;
    const updatedPost = {
      title: this.title,
      content: this.content,
      author: this.author // Include author in the update
    };

    try {
      const res = await fetch(`http://localhost:3001/api/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPost)
      });
      if (res.ok) {
        this.$router.push("/blog");
      } else {
        console.error("Error updating post:", res.statusText);
        alert("Failed to update post. Please try again.");
      }
    } catch (error) {
      console.error("Error updating post:", error);
      alert("Failed to update post. Please try again.");
    }
  }
}, 
};
</script>

<style scoped>
.background {
  background: linear-gradient(-45deg, #ff6ec4, #7873f5, #5ee7df, #b490ca);
  animation: gradientBG 15s ease infinite;
  height: 96vh;
  padding: 20px;
  
  
}

.edit-post {
  max-width: 600px;
  margin: 40px auto;
  background-color: #ffffff;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #2C3E50;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #2C3E50;
}

input,
textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #E0E0E0;
  border-radius: 6px;
  font-size: 16px;
  font-family: 'Inter', sans-serif;
  background-color: #F9FAFB;
}

button {
  background-color: #18BC9C;
  color: white;
  border: none;
  padding: 12px 24px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  display: block;
  margin: 0 auto;
}

button:hover {
  background-color: #15a689;
}
</style>