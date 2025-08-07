<template>
    <Nav/>

    <section class="hero">
         <div class="hero-image">
            <img src="D:\ok code\project-f\src\assets\images\original.png" alt="Blog illustration" />
        </div>
        <div class="hero-content">
            <h1>Manage Your Blog Effortlessly</h1>
            <p>Create, edit, and publish posts with ease. Your ideas deserve a clean, organized space.</p>
            <div class="hero-buttons">
            <router-link to="/AddPost">
            <button class="primary-btn">Create Post</button>
            </router-link>
            <router-link to="/blog">
            <button class="secondary-btn">Explore Blogs</button>
            </router-link>
            </div>
        </div>
    </section>
<!-- Cards-section  -->
    <section class="info-section">
        <h2 class="section-title">Why Choose Q-Blogs</h2>
        <div class="portrait-cards">

            <div class="portrait-card">
            <h3>🎯 Our Vision</h3>
            <p>To democratize publishing and let voices be heard without complexity or barriers.</p>
            <div class="card-image">
                <img src="D:\ok code\project-f\src\assets\images\employees-are-busy-doing-work.png" alt="">
            </div>
            </div>

            <div class="portrait-card">
            <h3>🛠 Our Services</h3>
            <p>Blog editing, scheduling, collaboration tools, custom domains, and more.</p>
            <div class="card-image">
            <img src="D:\ok code\project-f\src\assets\images\istockphoto-2188060182-612x612.png" alt="">
            </div>

            </div>

            <div class="portrait-card">
            <h3>🎁 Our Offers</h3>
            <p>Enjoy free premium tools, analytics, SEO boosters, and content templates at launch.</p>
            <div class="card-image">
            <img src="D:\ok code\project-f\src\assets\images\online-shopping-platform.png" alt="">
            </div>

            </div>
        </div>
    </section>

    <!-- Footer section  -->
    <Footer/>
</template> 

<script>
import axios from 'axios';

import Nav from '@/components/Nav.vue';
import Footer from '@/components/Footer.vue'
export default{
    name: 'home',
    components: {
        Nav, Footer
    },
    data() {
      return {
        offers: [],
        error: null,
      };
    },
    methods: {
        loadHomeFSM() {
        axios.post('http://localhost:3000/api/fsm', {
          state: 'idle',
          event: 'FETCH'
        })
        .then((res) => { 
          console.log("FSM response:", res.data);
          this.offers = res.data.data; // `data` not `offers`
          console.log("Offers loaded:", this.offers);
        })
        .catch((err) => {
          console.error("Error loading home data:", err);
          this.error = "Failed to load offers. Please try again later.";
        });
      },
    },

    mounted() {
      this.loadHomeFSM();
    }

};

</script>

<style>

.hero {
  display: flex;
  align-items: center;
  justify-content: space-around;
  background-color: white;
  padding-top: 60px;
  padding-bottom: 80px;
  flex-wrap: wrap;
}

.hero-content {
  max-width: 600px;
}

.hero h1 {
  font-size: 40px;
  color: #020829;
  font-family: 'Segoe UI', sans-serif;
  margin-bottom: 20px;
  width: 100%;
}

.hero p {
  font-size: 18px;
  font-family: 'Segoe UI', sans-serif;
  color: #171e22;
  margin-bottom: 30px;
}

.hero-buttons {
  display: flex;
  gap: 15px;
}

.primary-btn {
  background: linear-gradient(to right, #00c6ff, #0072ff);
  color: white;
  border: none;
  padding: 12px 24px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  transition: 0.3s ease;

}

.primary-btn:hover {
  background-color: #15a689;
 transform: translateY(-2px);
}

.secondary-btn {
  background-color: white;
  color: #2C3E50;
  border: 2px solid #2C3E50;
  padding: 12px 24px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  transition: 0.3s ease;
  
}

.secondary-btn:hover {
  background:linear-gradient(to right, #00c6ff, #0072ff);
  transform: translateY(-2px);
  color: white;
}
.hero-image {
    max-width: 600px;
}

.hero-image img {
  max-width: 100%;
  height: 100%;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  margin-top: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    text-align: center;
  }

  .hero-buttons {
    justify-content: center;
  }

  .hero-image {
    margin-top: 30px;
  }

  /* Cards Section */
}
.info-section {
  padding: 60px 40px;
  background:linear-gradient(135deg, #ffffff, #e0f7ff, #b3e5fc);
  text-align: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 60px;
  color:  transparent;
  background: linear-gradient(to left, #050404 0%, #ffa929 30%, #52ceff 50%, #c35aff 70%, #ffffff 100%);
  background-size: 200% auto;
  background-clip: text;
  -webkit-background-clip: text;
  animation: shine 8s ease-in-out infinite;
  font-family: inter, -apple-system, BlinkMacSystemFont,  sans-serif;
  margin-bottom: 40px;
}
@keyframes shine {
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
}
.portrait-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 30px;
  justify-content: center;
}

.portrait-card {
  background-color: #ffffff;
  border: 1px solid #E0E0E0;
  border-radius: 12px;
  padding: 30px 20px;
  height: 320px; /* makes it portrait */
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.portrait-card h3 {
  font-size: 20px;
  color: #2C3E50;
  margin-bottom: 12px;
}

.portrait-card p {
  font-size: 15px;
  color: #7F8C8D;
  line-height: 1.6;
}
.card-image {
    width: 100%;
    padding-top: 2rem;
}
.card-image img{
    width: 60%;
    height: 80%;
    justify-content: center;
    margin-left: 20px;
}


.portrait-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 25px rgba(0,0,0,0.1);
}
/* footer */





</style>