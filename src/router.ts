import { createWebHistory, createRouter } from 'vue-router'

import TourManagementDashboard from './components/TourManagementDashboard.vue'
import TourMap from './components/TourMap.vue'

const routes = [
  { path: '/', component: TourManagementDashboard },
  { path: '/round/:id', component: TourMap },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
