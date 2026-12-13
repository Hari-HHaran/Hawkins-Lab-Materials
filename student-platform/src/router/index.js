import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/lesson/:week/:slide(\\d+)?', name: 'lesson', component: () => import('../views/LessonView.vue') },
    { path: '/:catchAll(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from) {
    if (to.name !== from.name) return { top: 0 }
  },
})
