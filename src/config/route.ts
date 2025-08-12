import Index from "../pages/Index.vue";
import TeamPage from "../pages/TeamPage.vue";
import UserPage from "../pages/UserPage.vue";
import SearchPage from "../pages/SearchPage.vue";
import UserEditPage from "../pages/UserEditPage.vue";
import SearchResultPage from "../pages/SearchResultPage.vue";
import UserLoginPage from "../pages/UserLoginPage.vue";
import TeamAddPage from "../pages/TeamAddPage.vue";
import TeamUpdatePage from "../pages/TeamUpdatePage.vue";
import UserUpdatePage from "../pages/UserUpdatePage.vue";
import UserCreateTeamPage from "../pages/UserCreateTeamPage.vue";
import UserJoinTeamPage from "../pages/UserJoinTeamPage.vue";

// 定义路由
const routes = [
    { path: '/', title: '主页', component:  Index },
    { path: '/team', title: '找队伍', component: TeamPage },
    { path: '/user', title: '个人', component: UserPage },
    { path: '/search', title: '搜索', component: SearchPage },
    { path: '/user/list', title: '用户列表', component: SearchResultPage },
    { path: '/user/edit', title: '编辑信息', component: UserEditPage },
    { path: '/user/login', title: '登录', component: UserLoginPage },
    { path: '/team/add', title: '添加队伍', component: TeamAddPage },
    { path: '/team/update', title: '更新队伍信息', component: TeamUpdatePage },
    { path: '/user/update', title: '编辑个人信息', component: UserUpdatePage },
    { path: '/user/team/create', title: '我创建的队伍', component: UserCreateTeamPage },
    { path: '/user/team/join', title: '我加入的队伍', component: UserJoinTeamPage },
]

export default routes;