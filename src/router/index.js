import { createRouter, createWebHistory } from 'vue-router'
import GraphPage from '../pages/GraphPage.vue'

const routes = [
  {
    path: '/',
    name: 'graph',
    component: GraphPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
