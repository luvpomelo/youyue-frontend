<script setup>
import {useRouter} from "vue-router";
import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showFailToast} from "vant";
import 'vant/es/toast/style'

const router = useRouter()

// 跳转到加入队伍页
const doAddTeam = () => {
  router.push({
    path: "/team/add"
  })
}

const teamList = ref([])
const searchText = ref("")
const active = ref("public")

/**
 * 获取队伍列表
 * @param val
 * @param status
 * @returns {Promise<void>}
 */
const getTeamList = async (val = '', status = 0) => {
  const res = await myAxios.get("/team/list", {
    params: {
      searchText: val,
      status: status
    }
  })
  if (res.code === 0) {
    teamList.value = res.data
  } else {
    showFailToast("获取数据失败")
  }
}

onMounted(() => {
  getTeamList()
})

const onSearch = (val) => {
  getTeamList(val)
}

const onTabChange = (name) => {
  if (name === "public") {
    // 查询公开的队伍
    getTeamList(searchText.value, 0)
  } else {
    // 查询加密的队伍
    getTeamList(searchText.value, 2)
  }
}
</script>

<template>
  <div id="teamPage">
    <form action="/">
      <van-search
          v-model="searchText"
          show-action
          placeholder="搜索队伍"
          @search="onSearch"
          @cancel="onCancel"
      />
    </form>
    <van-tabs v-model:active="active" @change="onTabChange">
      <van-tab title="公开" name="public"/>
      <van-tab title="加密" name="private"/>
    </van-tabs>
    <div style="margin-bottom: 10px"/>
    <van-button class="add-button" icon="plus" type="primary" @click="doAddTeam"/>
    <team-card-list :teamList="teamList" />
    <van-empty description="暂无数据" v-if="teamList?.length < 1" />
  </div>
</template>

<style scoped>
.add-button {
  position: fixed;
  bottom: 60px;
  right: 12px;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  z-index: 1;
}
</style>