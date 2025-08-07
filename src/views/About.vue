<template>
    <Nav/>
    
  <div class="about-page">
    <section class="intro">
      <h1>About Q-Blogs</h1>
      <p>Q-Blogs is a modern blog post management platform crafted for thinkers, creators, and truth speakers. We empower users to share stories, ideas, and knowledge — with ease and authenticity.</p>
    </section>

    <section class="mission">
      <h2>🌱 Our Mission</h2>
      <p>To make storytelling and publishing accessible to everyone — simple, smooth, and secure.</p>
    </section>

    <section class="vision">
      <h2>🎯 Our Vision</h2>
      <p>We envision a world where every voice can be heard. Q-Blogs stands for creative freedom, responsible content, and digital empowerment.</p>
    </section>

    <section class="why-us">
      <h2>💡 Why Choose Q-Blogs?</h2>
      <ul>
        <li>✅ Easy blog management</li>
        <li>✅ Simple UI and smooth UX</li>
        <li>✅ Secure and user-first experience</li>
        <li>✅ Perfect for learning, writing, and publishing</li>
      </ul>
    </section>
  </div>
     <Footer/>
 
</template>

<script>
import Nav from '@/components/Nav.vue'
import Footer from '@/components/Footer.vue'
export default {
  components: {
    Nav,
    Footer
  },
  // ... rest of the options
}

</script>

<style scoped>

.about-page {
  padding: 60px 20px;
  background: linear-gradient(-45deg, #ff6ec4, #7873f5, #5ee7df, #b490ca);
  min-height: 100vh;
  font-family: 'Inter', sans-serif;
  color: #333;
}

section {
  max-width: 800px;
  margin: auto;
  margin-bottom: 50px;
  padding: 20px;
  background: rgba(255,255,255,0.95);
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
section:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.1);
}

h1, h2 {
  color: #2c3e50;
}

ul {
  padding-left: 20px;
}

ul li {
  margin-bottom: 10px;
  font-weight: 500;
}
</style>