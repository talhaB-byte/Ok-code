import { createRouter, createWebHistory} from  'vue-router';
import Home from '../views/Home.vue';
import Profile from '../views/Profile.vue';
import Login from '../views/Login.vue';
import Signup from '../views/Signup.vue';
import Blog from '../views/Blog.vue';
import About from '../views/About.vue'; // ✅ no space
import AddPost from '../views/AddPost.vue';
import DeletePost from '../views/DeletePost.vue'; // Assuming DeletePost is a component
import EditPost from '../views/EditPost.vue';
import BlogDetail from '../views/BlogDetail.vue'; // Assuming BlogDetail is a component
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/home', name: 'Home', component: Home },
    { path: '/profile', name: 'Profile', component: Profile },
    { path: '/', name: 'Login', component: Login },
    { path: '/signup', name: 'Signup', component: Signup },
    { path: '/blog', name: 'Blog', component: Blog },
    { path: '/about', name: 'About', component: About },
    { path: '/addpost', name: 'AddPost', component: AddPost },
    { path: '/edit/:id', name: 'EditPost', component: EditPost },
    { path: '/delete/:id', name: 'DeletePost', component: DeletePost }, // Assuming DeletePost is a component
    { path: '/blogdetail/:id', name: 'BlogDetail', component: BlogDetail } // Assuming BlogDetail is a component
  ]
});

export default router;

