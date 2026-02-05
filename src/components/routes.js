
import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from './MainLayout.vue'

const routes = [
    {
        path: "/", component: MainLayout
    }

]
const router = createRouter({
    history: createWebHistory(),
    routes,
})
export default router