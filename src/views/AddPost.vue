<template>
  <div class="background">


    <section class="add-post">
      <h2>Create a New Blog Post</h2>
      
      <form @submit.prevent="submitPost">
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
        <div class="form-group">
          <label for="created_at">Created At</label>
          <input type="datetime-local" id="created_at" v-model="created_at" required />
        </div>

        <button type="submit">Publish Post</button>
      </form>
    </section>
  </div>
</template>


<script>
export default {
  name: 'AddPost',
  data() {
    return {
      title: '',
      content: '',
      author:'',
      created_at: new Date().toISOString().slice(0, 16) // Default to current date and time
    };
  },
  methods: {

    async submitPost() {
      const user = JSON.parse(localStorage.getItem('user'));
      console.log("User Data:", user);
      const user_id = user && user.user ? user.user.id : null;
      console.log("User ID:", user_id);
      if (!user_id) {
        alert('User not logged in. Please log in to create a post.');
        return;
      }
      const NewPost = {
        title: this.title,
        content: this.content,
        author: this.author,
        created_at: this.created_at,
        user_id: user_id
      };
      console.log("New Post Data:", NewPost);

      await fetch("http://localhost:3001/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(NewPost)
      });

      this.$router.push('/blog'); // Redirect to Blog List
    }
         
  }
};
</script>

<style scoped>
.background {
  background: linear-gradient(-45deg, #ff6ec4, #7873f5, #5ee7df, #b490ca);
  animation: gradientBG 15s ease infinite;
  height: 96vh;
  padding: 20px;
  
  
}



.add-post {
 position: relative;
  z-index: 1; /* Higher than video */
  max-width: 600px;
  margin: auto;
  padding: 2rem;
  background-color: rgba(255, 255, 255, 0.85);
  border-radius: 8px;
  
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