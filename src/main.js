const originalResizeObserver = window.ResizeObserver;
if (originalResizeObserver) {
  window.ResizeObserver = class ResizeObserver extends originalResizeObserver {
    constructor(callback) {
      // 用requestAnimationFrame包装回调，避免循环通知
      super((entries, observer) => {
        requestAnimationFrame(() => {
          callback(entries, observer);
        });
      });
    }
  };
}

import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css';
import { EventBus } from './config/event-bus.js';
const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
// 将 EventBus 挂载到 Vue 应用实例上
app.config.globalProperties.$bus = EventBus;
app.config.productionTip = false;
app.use(ElementPlus)
app.use(router)
app.mount('#app')
