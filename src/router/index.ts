import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomePage from '@/components/HomePage.vue'
import LoginPage from '@/components/LoginPage.vue'
import RegisterPage from '@/components/RegisterPage.vue'
import CategoryPage from '@/components/CategoryPage.vue'
import PersonalPage from '@/components/PersonalPage.vue'
import TicketPage from '@/components/TicketPage.vue'
import AdminPage from '@/components/AdminPage.vue'

// 动态导入types文件夹下的组件
const Anime = () => import('@/components/subcomponents/CategoryElements/types/Anime.vue')
const Concert = () => import('@/components/subcomponents/CategoryElements/types/Concert.vue')
const Dance = () => import('@/components/subcomponents/CategoryElements/types/Dance.vue')
const Exhibition = () => import('@/components/subcomponents/CategoryElements/types/Exhibition.vue')
const Kids = () => import('@/components/subcomponents/CategoryElements/types/Kids.vue')
const Music = () => import('@/components/subcomponents/CategoryElements/types/Music.vue')
const Quyi = () => import('@/components/subcomponents/CategoryElements/types/Quyi.vue')
const Sports = () => import('@/components/subcomponents/CategoryElements/types/Sports.vue')
const Theater = () => import('@/components/subcomponents/CategoryElements/types/Theater.vue')
const Travel = () => import('@/components/subcomponents/CategoryElements/types/Travel.vue')

// 定义路由数组
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage,
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterPage,
  },
  {
    path: '/category',
    name: 'Category',
    component: CategoryPage,
    props: (route) => ({ type: route.params.type || '' }),
    children: [
      {
        path: '',
        name: 'CategoryDefault', // 添加一个默认子路由
        component: CategoryPage, // 如果没有选择类别，展示默认的分类
        meta: { title: '全部' },
      },
      {
        path: 'anime',
        name: 'Anime',
        component: Anime,
        meta: { title: '二次元' },
      },
      {
        path: 'concert',
        name: 'Concert',
        component: Concert,
        meta: { title: '演唱会' },
      },
      {
        path: 'dance',
        name: 'Dance',
        component: Dance,
        meta: { title: '舞蹈' },
      },
      {
        path: 'exhibition',
        name: 'Exhibition',
        component: Exhibition,
        meta: { title: '展览' },
      },
      {
        path: 'kids',
        name: 'Kids',
        component: Kids,
        meta: { title: '儿童' },
      },
      {
        path: 'music',
        name: 'Music',
        component: Music,
        meta: { title: '音乐' },
      },
      {
        path: 'quyi',
        name: 'Quyi',
        component: Quyi,
        meta: { title: '曲艺' },
      },
      {
        path: 'sports',
        name: 'Sports',
        component: Sports,
        meta: { title: '体育' },
      },
      {
        path: 'theater',
        name: 'Theater',
        component: Theater,
        meta: { title: '戏剧' },
      },
      {
        path: 'travel',
        name: 'Travel',
        component: Travel,
        meta: { title: '旅游' },
      },
    ],
  },
  {
    path: '/personal',
    name: 'Personal',
    component: PersonalPage,
  },
  {
    path: '/ticket',
    name: 'Ticket',
    component: TicketPage,
  },
  {
    path: '/admin',
    name: 'Admin',
    component: AdminPage,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
