<script setup lang="ts">
import {ref, watchEffect} from "vue";
import myAxios from "../plugins/myAxios.js";
import {showFailToast} from "vant";
import UserCardList from "../components/UserCardList.vue";

const userList = ref([])
const isMatchMode = ref<boolean>(false)
const loading = ref<boolean>(true)

const loadData = async () => {
  let userListData
  loading.value = true
  if (isMatchMode.value) {
    const num = 10
    userListData = await myAxios.get('/user/match', {
      params: {
        num: num
      },
    }).then(function (response) {
      return response?.data
    }).catch(function () {
      showFailToast('获取用户列表失败')
    })
  } else {
    userListData = await myAxios.get('/user/recommend', {
      params: {
        pageSize: 7,
        pageNum: 1
      },
    }).then(function (response) {
      return response?.data?.records
    }).catch(function () {
      showFailToast('获取用户列表失败')
    })
  }
  if (userListData) {
    userListData.forEach(user => {
      if (user.tags) {
        user.tags = JSON.parse(user.tags)
      }
    })
    userList.value = userListData
  }
  loading.value = false
}

watchEffect(() => {
  loadData()
})
</script>

<template>
  <van-cell center title="心动模式">
    <template #right-icon>
      <van-switch v-model="isMatchMode" />
    </template>
  </van-cell>
  <user-card-list :user-list="userList" :loading="loading"/>
  <van-empty description="暂无数据" v-if="!userList || userList.length < 1" />
</template>

<style scoped>

</style>