import { createRouter, createWebHistory } from 'vue-router'
import login from '../components/login'
import manage from '../page/manage.vue'
import Home from '../page/home.vue'
import result from '@/page/result.vue'
import dataManage from '@/page/dataManage.vue'
import liabilityManage from '@/page/liabilityManage.vue'
import profitManage from '@/page/profitManage.vue'
import assetManage from '@/page/assetManage.vue'
import detailPage from '@/page/detailPage.vue'
// 定义路由组件
const routes = [
  {
    path: '/',
    name: 'root',
    component: login
  },
   {
    path: '/login',
    name: 'login',
    component: login
  },
  {
    path: '/manage',
    name: 'manage',
    component: manage,
    children:[
      {
        path: '/home',
        name: 'home',
        component: Home,
        meta: ['首页'],
      },{
			path: '/resultManage',
			component: result,
			meta: ['数据查询', '结果表'],
		},{
			path: '/assetManage',
			component: assetManage,
			meta: ['数据查询', '资产数据查询'],
		}, {
			path: '/liabilityManage',
			component: liabilityManage,
			meta: ['数据查询', '负债数据查询'],
		},  {
			path: '/profitManage',
			component: profitManage,
			meta: ['数据查询', '利润数据查询'],
		},  {
			path: '/dataManage',
			component: dataManage,
			meta: ['数据管理', '添加数据'],
		},  {
			path: '/detailPage',
			component: detailPage,
			meta: ['数据详情', '详情页'],
		}
    ]
  }
]
// 创建路由实例
export default createRouter({
  history: createWebHistory(),
  routes
})