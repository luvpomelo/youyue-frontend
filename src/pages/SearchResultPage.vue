<script setup>
import {useRoute} from "vue-router";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.js";
import qs from "qs";
import {showFailToast, showSuccessToast} from "vant";
import 'vant/es/toast/style'
import UserCardList from "../components/UserCardList.vue";

const route = useRoute()
const { tags } = route.query
const userList = ref([])

onMounted(async () => {
  const userListData = await myAxios.get('/user/search/tags', {
    params: {
      tagNameList: tags
    },
    // vant3的用法
    // paramsSerializer: params =>{
    //   return qs.stringify(params,{indices: false})
    // }

    // 序列化
    paramsSerializer: {
      serialize: params => {
        return qs.stringify(params, {arrayFormat: "repeat"})
      }
    }
  }).then(function (response) {
    return response?.data
  }).catch(function () {
    showFailToast('搜索失败')
  })
  if (userListData) {
    userListData.forEach(user => {
      if (user.tags) {
        user.tags = JSON.parse(user.tags)
      }
    })
    userList.value = userListData
  }
})

const mockUser = {
  id: 1,
  username: '若水',
  userAccount: "001",
  profile: '一代人有一代人的长征路',
  avatarUrl: 'https://img2.baidu.com/it/u=60179783,1533534192&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500',
  gender: 0,
  phone: '12581',
  email: 'ruoshui@qq.com',
  userRole: 0,
  homeCode: '1',
  tags: ["法语","汉语言文学"],
  createTime: Date,
}

</script>

<template>
  <user-card-list :user-list="userList" />
  <van-empty description="暂无数据" v-if="!userList || userList.length < 1" />
</template>

<style scoped>

</style>