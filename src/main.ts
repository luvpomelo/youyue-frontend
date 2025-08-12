import { createApp } from 'vue'
import App from './App.vue'
// 引入自己定制的全局样式
import './global.css'
// 按需引入组件
// 1. 引入需要的组件
import {Button, Icon, NavBar, Tabbar, TabbarItem} from 'vant';
// 2. 引入组件样式
import 'vant/lib/index.css';

import {createRouter} from "vue-router";
import * as VueRouter from 'vue-router';
import routes from "./config/route.ts";

const app= createApp(App)

// 3. 注册需要的组件
app.use(Button);
app.use(NavBar);
app.use(Icon);
app.use(Tabbar);
app.use(TabbarItem);

const router = createRouter({
    // history: createMemoryHistory(),
    // 这种模式利用了 HTML5 History API 来实现 URL 的变化，不会在 URL 中出现 # 符号。
    // 它可以让 URL 看起来更像是传统的多页网站，例如 http://www.example.com/user/profile
    // 而不是 http://www.example.com/#/user/profile。
    // history: VueRouter.createWebHashHistory(),
    history: VueRouter.createWebHistory(),
    routes,
})

app.use(router);
app.mount('#app')



