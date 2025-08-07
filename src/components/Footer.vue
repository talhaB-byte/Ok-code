<template>
 <footer class="site-footer">
        <div class="footer-container">

            <div class="footer-section">
            <h3>About Q-Blogs</h3>
            <p>Q-Blogs is a modern blogging management platform where users can write, edit, and publish their thoughts with ease. We empower creators to focus on content — not the tech.</p>
            </div>

            <div class="footer-section">
            <h3>Contact Us</h3>
            <ul>
                <li>Email: support@qblogs.com</li>
                <li>Phone: +92-XXX-XXXXXXX</li>
                <li>Location: Lahore, Pakistan</li>
            </ul>
            </div>

            <div class="footer-section">
            <h3>Explore</h3>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Blog Posts</a></li>
                <li><a href="#">Create a Blog</a></li>
                <li><a href="#">FAQ</a></li>
            </ul>
            </div>

            <div class="footer-section">
            <h3>Quick Links</h3>
            <ul>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Community Guidelines</a></li>
                <li><a href="#">Support</a></li>
            </ul>
            </div>

        </div>

        <div class="footer-bottom">
            <p>&copy; 2025 Q-Blogs. All rights reserved.</p>
        </div>
    </footer>
</template>

<script>

</script>

<style>
.site-footer {
  background-color: #072849;
  color: #ffffff;
  padding: 50px 30px 20px;
  border-top: 1px solid #E0E0E0;
  font-family: 'Inter', sans-serif;
}

.footer-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.footer-section h3 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #ffffff;
}

.footer-section p,
.footer-section li {
  font-size: 15px;
  color: #f0f5ff;
  line-height: 1.6;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section a {
  text-decoration: none;
  color: #f2feff;
  transition: color 0.3s ease;
}

.footer-section a:hover {
  color: #1a85ff;
}

.footer-bottom {
  text-align: center;
  font-size: 14px;
  color: #ffffff;
  border-top: 1px solid #1a85ff;
  padding-top: 15px;
}
</style>