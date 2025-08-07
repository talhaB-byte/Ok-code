<template>
  <nav class="navbar">
    <div class="navbar-left">
      <h1 class="logo">Q-Blogs</h1>
    </div>

    <ul class="nav-links">
      <li @click="gotohome"><a href="#">Home</a></li>
      <li @click="goto"><a href="">blogs</a></li>
      <li @click="gotoabout"><a href="#">About Us</a></li>
    </ul>

    <div class="navbar-right">
      <!-- Not Logged In -->
      <router-link v-if="!isLoggedin" to="/">
        <button class="nav-btn" onClick="/">Login</button>
      </router-link>
      
       
       <!-- <button class="nav-btn" v-if="!isLoggedin" @click="handleLogin">Login</button> -->
      
      <router-link v-if="!isLoggedin" to="/signup">
        <button class="nav-btn">Sign Up</button>
      </router-link>

      <!-- Logged In -->
      <div v-else class="user-section" @mouseover="showInfo = true" @mouseleave="showInfo = false">
        <span class="user-icon">👤</span>
        <span>{{ user?.name || user?.email }}</span>
        <button class="nav-btn" @click="handleLogout">Logout</button>

        <div v-if="showInfo" class="user-tooltip">
            <p><strong>Name:</strong> {{ user.name }}</p>
            <p><strong>Email:</strong> {{ user.email }}</p>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { getUser, isLoggedIn, logout } from "@/utils/auth";

export default {
  name: 'Nav',
  data() {
    return {
      // user: null,
      showInfo: false, // Track whether to show user info tooltip
      user:{
        name: "",
        email: ""
      }

    };
  },
  computed: {
    isLoggedin() {
      return isLoggedIn(); // ✅ corrected casing
    }
  },
  mounted() {
    this.user = getUser();
  },
  methods: {
    goto() {
      this.$router.push('/blog');
    },
    gotohome() {
      this.$router.push('/home');
    },
    gotoabout() {
      this.$router.push('/about');
    },
async handleLogin() {
  try {
    const API_BASE_URL = 'http://localhost:3000';
    const res = await fetch(`${API_BASE_URL}/INIT`);
    const data = await res.json();

    console.log("Login response:", data);
    if (!data.user) throw new Error("User not found in response");

    // ✅ Save user to localStorage
    localStorage.setItem("user", JSON.stringify(data.user));
    this.user = data.user; 
    this.$router.push("/login");
  } catch (err) {
    alert("Login failed");
    console.error(err);
  }
},


    handleLogout() {
      logout();
      this.user = null;
      this.$router.push("/");
    }
  }
};
</script>


<style>
.user-section {
  display: flex;
  gap: 10px;
  align-items: center;
  cursor: pointer;
}
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  background:  linear-gradient(to right, #00c6ff, #0072ff); /* premium gradient */
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  border-radius: 2px;
  position: sticky;
  top: 0;
  z-index: 999;
  
}
.user-icon {
  font-size: 24px;
  margin-right: 8px;
}
.user-tooltip {
  position: absolute;
  top: 35px;
  left: 0;
  background-color: #333;
  color: white;
  padding: 10px;
  border-radius: 6px;
  font-size: 14px;
  white-space: nowrap;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

.logo {
  font-size: 1.5rem ;
  margin: 0;
  color: #ffffff;
  text-shadow:0,0, 0, 0.5 #7034fd;
}
.nav-links {
  list-style: none;
  display: flex;
  gap: 20px;
  margin: 0;
  justify-content: center;
  padding: 0;
}

.nav-links a {
  color:#f5f5f5;;
  text-decoration: none;
  font-weight: 800;
  font-size: large;
  transition: color 0.3s ease;
  text-shadow: 0 1px 4px rgba(40, 31, 163, 0.2);
}
.nav-links ul{
    justify-content: center;
} 

.nav-links a:hover {
  color: #110c0a;
  transform: scale3d(1.1, 1.1, 1);

}


.navbar-right {
  display: flex;
  gap: 12px;
}

.nav-btn {
  background-color: #ffffff;
  color: rgb(2, 19, 44);
  border: 1px solid #ffffff;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.nav-btn:hover {
  background: linear-gradient(to right, #00c6ff, #0072ff);
}

@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .navbar-right {
    margin-top: 10px;
    width: 100%;
    justify-content: flex-start;
  }

  .nav-btn {
    width: 100px;
  }
}
</style>