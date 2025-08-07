<template>
   <Nav/>
  <div class="profile-page">
    <div class="profile-card" v-if="user">
      <h2>Hello, {{ user.name }}</h2>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <button @click="logout">Logout</button>
    </div>

    <div v-else class="unauth-msg">
      <h3>You are not logged in.</h3>
      <router-link to="/login">Go to Login</router-link>
    </div>
  </div>
  <Footer/>
</template>


<script>

</script>


<style scoped>
.profile-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(-45deg, #ff6e7f, #ffb88c, #ff6f61, #ffafbd);
  background-size: 400% 400%;
  animation: animateProfile 12s ease infinite;
}

@keyframes animateProfile {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.profile-card {
  background-color: rgba(255, 255, 255, 0.95);
  padding: 40px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  min-width: 320px;
}

.profile-card h2 {
  margin-bottom: 10px;
  color: #2C3E50;
}

.profile-card p {
  font-size: 16px;
  margin-bottom: 20px;
  color: #555;
}

button {
  background-color: #18BC9C;
  color: white;
  padding: 10px 24px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
}

button:hover {
  background-color: #149e86;
}

.unauth-msg {
  background: white;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
}
</style>
