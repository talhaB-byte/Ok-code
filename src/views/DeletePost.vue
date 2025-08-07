<template>
  <section class="delete-post">
    <h2>Delete Blog Post</h2>
    <p>Are you sure you want to delete this post?</p>

    <div class="btn-group">
      <button @click="confirmDelete" class="delete-btn">Yes, Delete</button>
      <button @click="cancelDelete" class="cancel-btn">Cancel</button>
    </div>
  </section>
</template>

<script>
export default {
  name: 'DeletePost',
  data() {
    return {
      id: this.$route.params.id
    };
  },
  methods: {
    async confirmDelete() {
      try {
        const res = await fetch(`http://localhost:3001/api/posts/${this.id}`, {
          method: 'DELETE'
        });

        if (res.ok) {
          alert('Post deleted successfully.');
          this.$router.push('/blog');
        } else {
          const error = await res.json();
          console.error('Delete failed:', error.message);
          alert('Failed to delete post.');
        }
      } catch (err) {
        console.error('Error deleting post:', err);
        alert('Something went wrong while deleting.');
      }
    },
    cancelDelete() {
      this.$router.push('/blog');
    }
  }
};
</script>


<style scoped>
.delete-post {
  max-width: 500px;
  margin: 2rem auto;
  text-align: center;
}

.btn-group {
  margin-top: 1.5rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.delete-btn {
  background-color: #e53935;
  color: #fff;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cancel-btn {
  background-color: #ccc;
  color: #333;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
