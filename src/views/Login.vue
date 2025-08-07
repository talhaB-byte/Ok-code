<template>
    <div class="container">
      <section class="auth-form">
        <h2>Login</h2>
        <form @submit.prevent="handleLogin">
          <input type="email" v-model="email" placeholder="Email" required />
          <input type="password" v-model="password" placeholder="Password" required />
          <button type="submit">Login</button>
          <p class="note">Don't have an account? <router-link to="/signup">Signup</router-link></p>
        </form>
      </section>
    </div>
</template>

<script>
import axios from 'axios';
export default {
  name: 'Login',
  data() {
    return {
      email: "",
      password: ""
    };
  },
  methods: {
    async handleLogin() {
     try{
      const result = await axios.post('http://localhost:3000/login', {
        transition: "LOGIN",
        data: {
          email: this.email,
          password: this.password
        }
      });
      const data = result.data;
      console.log("Login response:", data);
      if (data.success) {
        // Save user data to localStorage
        localStorage.setItem("user", JSON.stringify(data.user));
        this.$router.push("/home");
      } else {
        alert(data.message || "Login failed");
      }
     }catch (error) {
        console.error("Login error:", error);
        alert("Login failed. Please try again.");
      }
    }
  }
};
</script>


<style scoped>
.container{
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background: #1D2B53;
}
.auth-form {
  max-width: 400px;
  
  margin: 60px auto;
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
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
button:hover{
  cursor: pointer;
}
.note {
  text-align: center;
  margin-top: 12px;
}
</style>