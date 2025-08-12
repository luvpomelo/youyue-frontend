<script setup>
import {useRouter} from "vue-router";
import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showFailToast} from "vant";
import 'vant/es/toast/style'

const router = useRouter()

const teamList = ref([])
const searchText = ref("")

const getTeamList = async (val = '') => {
  const res = await myAxios.get("/team/list/my-create", {
    params: {
      searchText: val,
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
</script>

<template>
  <div id="userCreateTeamPage">
    <form action="/">
      <van-search
          v-model="searchText"
          show-action
          placeholder="搜索队伍"
          @search="onSearch"
          @cancel="onCancel"
      />
    </form>
    <team-card-list :teamList="teamList" />
    <van-empty description="未创建有队伍" v-if="teamList?.length < 1" />
  </div>
</template>

<style scoped>

</style>