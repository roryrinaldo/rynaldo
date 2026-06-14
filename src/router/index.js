import { createRouter, createWebHistory } from 'vue-router';

import Home from '../pages/LandingPage.vue';
import ProjectDetail from '../pages/ProjectDetailPage.vue';
import Projects from '../pages/ProjectsPage.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/projects',
    name: 'Projects',
    component: Projects,
  },
  {
    path: '/projects/:slug',
    name: 'ProjectDetail',
    component: ProjectDetail,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        top: 72,
        behavior: 'smooth',
      };
    }

    return { top: 0 };
  },
});

export default router;
