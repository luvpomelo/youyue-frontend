<template>
  <van-nav-bar
      :title="title"
      left-arrow
      @click-left="onClickLeft"
      @click-right="onClickRight"
  >
    <template #right>
      <van-icon name="search" size="18"/>
    </template>
  </van-nav-bar>

  <div id="content">
    <router-view />
  </div>

  <van-tabbar route>
    <van-tabbar-item to="/" icon="home-o" name="index">主页</van-tabbar-item>
    <van-tabbar-item to="/team" icon="search" name="team">队伍</van-tabbar-item>
    <van-tabbar-item to="/user" icon="friends-o" name="user">个人</van-tabbar-item>
  </van-tabbar>

</template>

<script setup lang="ts">
import {useRouter} from "vue-router";
import {ref} from "vue";
import routes from "../config/route.ts";

const DEFAULT_TITLE = '主页'
const router = useRouter();
const title = ref(DEFAULT_TITLE)

/**
 * 根据路由切换标题
 */
router.beforeEach((to) => {
  const toPath = to.path
  // 遍历路由数组 routes 里的对象
  const route = routes.find((route) => route.path === toPath)
  title.value = route?.title ?? DEFAULT_TITLE
})

const onClickLeft = () => {
  router.back();
};

const onClickRight = () => {
  router.push('/search')
};

</script>

<style scoped>
#content {
  padding-bottom: 70px;
  margin-top: 5px;
}
</style>