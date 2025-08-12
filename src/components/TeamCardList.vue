<script setup lang="ts">
import type {TeamType} from "../models/team";
import {teamStatusEnum} from "../constants/team.ts";
import myAxios from "../plugins/myAxios.ts";
import {showToast} from "vant";
import 'vant/es/toast/style'
import {onMounted, ref} from "vue";
import {getCurrentUser} from "../services/user.ts";

interface TeamCardListProps {
  teamList: TeamType[];
}
const props = defineProps<TeamCardListProps>();

const showEnterPassword = ref(false)
const password = ref('')
const joinTeamId = ref(0)

// todo 给队伍加图片
/**
 * 判断队伍状态
 * @param team
 */
const isSecret = (team) => {
  joinTeamId.value = team.id
  if (team.status === 2) {
    showEnterPassword.value = true
  } else {
    doJoinTeam()
  }
}

const doJoinCancel = () => {
  joinTeamId.value = 0
  password.value = ''
}

/**
 * 加入队伍
 */
const doJoinTeam = async () => {
  const res = await myAxios.post('/team/join', {
    teamId: joinTeamId.value,
    password: password.value
  })
  if (res.code === 0) {
    doJoinTeam()
    showToast('加入成功')
    window.location.reload();
  } else {
    const description = res.description ? res.description : "加入失败"
    showToast(description)
  }
}

const currentUser = ref();
// 获取当前登录用户
onMounted(async () => {
  currentUser.value = await getCurrentUser();
})

/**
 * 更新队伍
 * @param id
 */
const doUpdateTeam = async (id: number) => {
  const res = await myAxios.post('/team/join', {
    teamId: id
  })
  if (res.code === 0) {
    showToast('更新成功')
  } else {
    const description = res.description ? res.description : "更新失败"
    showToast(description)
  }
}

/**
 * 退出队伍
 * @param id
 */
const doQuitTeam = async (id: number) => {
  const res = await myAxios.post('/team/quit', {
    teamId: id
  })
  if (res.code === 0) {
    showToast('退出成功')
  } else {
    const description = res.description ? res.description : "操作失败"
    showToast(description)
  }
}

/**
 * 解散队伍
 * @param id
 */
const doDeleteTeam = async (id: number) => {
  const res = await myAxios.post('/team/delete', {
    id: id
  })
  if (res.code === 0) {
    showToast('已解散')
  } else {
    const description = res.description ? res.description : "操作失败"
    showToast(description)
  }
}
</script>

<template>
  <div id="teamCardList">
    <van-card
        v-for="team in props.teamList"
        :desc="team.description"
        :title="team.name"
    >
      <template #tags>
        <van-tag plain type="primary" style="margin-right: 8px; margin-top: 8px">
          {{ teamStatusEnum[team.status] }}
        </van-tag>
      </template>
      <template #bottom>
        <div style="margin-top: 10px">
          <span style="color: darkgray">{{ `队伍人数: ${team.hasJoinNum}/${team.maxNum}` }}</span>
        </div>
        <div>
          <span style="color: darkgray"> 创建时间：{{ team.createTime }}</span>
        </div>
        <div v-if="team.expireTime">
          <span style="color: darkgray"> 过期时间：{{ team.expireTime }}</span>
        </div>
      </template>
      <template #footer>
        <van-button v-if="!team.hasJoin"
                    size="small"
                    color="#53c2ed"
                    @click="isSecret(team)">
          加入队伍
        </van-button>
        <van-button v-if="team.createUser?.id === currentUser?.id"
                    size="small"
                    color="#53c2ed"
                    @click="doUpdateTeam(team.id)">
          更新队伍
        </van-button>
        <van-button v-if="team.hasJoin"
                    size="small"
                    color="#f17035"
                    @click="doQuitTeam(team.id)">
          退出队伍
        </van-button>
        <van-button v-if="team.createUser?.id === currentUser?.id"
                    size="small"
                    color="#f17035"
                    @click="doDeleteTeam(team.id)">
          解散队伍
        </van-button>
      </template>
    </van-card>
    <van-dialog v-model:show="showEnterPassword"
                title="请输入密码"
                show-cancel-button
                @cancel="doJoinCancel"
                @confirm="doJoinTeam">
      <van-field v-model="password" />
    </van-dialog>
  </div>
</template>

<style scoped>

</style>