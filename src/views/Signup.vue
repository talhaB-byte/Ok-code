<template>
  <div class="container">
    <section class="auth-form">
      <h2>Create Account</h2>
      <form @submit.prevent="handleSignup">
        <input type="text" v-model="name" placeholder="Full Name" required />
        <input type="email" v-model="email" placeholder="Email" required />
        <input type="password" v-model="password" placeholder="Password" required />
        <button type="submit">Sign Up</button>
        <p class="note">Already have an account? <router-link to="/">Login</router-link></p>
      </form>
    </section>
  </div>
</template>

<script>
import { Transition } from 'vue';
import axios from 'axios';  
export default {
  data() {
    return {
      name: '',
      email: '',
      password: ''
    };
  },
  methods: {
    async handleSignup() {
      try {
        const user = {
          name: this.name,
          email: this.email,
          password: this.password
        };

        const res = await axios.post('http://localhost:3000/signup', {
          transition: "SIGNUP",
          data: {
            name: user.name,
            email: user.email,  
            password: user.password

          }
        });

        const result = res.data;
        console.log("Signup response:", result);

        if (result.success) {
          // Save user data to localStorage
          localStorage.setItem("user", JSON.stringify(result.user));
          this.$router.push("/");
         
        }
        
        
      
      } catch (err) {
        console.error("❌ Signup Error:", err.message);
        alert(err.message || "Signup failed. Please try again.");
      }
    }
  }
};
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #1D2B53;
}
.auth-form {
  max-width: 400px;
  margin: 0 auto;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  padding-right: 55px;
}
h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #2C3E50;
}
input {
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  border: 1px solid #E0E0E0;
  border-radius: 6px;
  font-size: 16px;
}
button {
  width: 100%;
  padding: 12px;
  background-color: #18BC9C;
  border: none;
  color: white;
  border-radius: 6px;
  font-size: 16px;
  margin-left: 1rem;
}
button:hover {
  cursor: pointer;
}
.note {
  text-align: center;
  margin-top: 12px;
}
</style>
