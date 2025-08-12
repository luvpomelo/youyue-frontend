<script setup>
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.js";
import {showFailToast, showToast} from "vant";
import 'vant/es/toast/style'
import {useRoute, useRouter} from "vue-router";

const router = useRouter();
const route = useRoute();

// 获取其他页面传递过来要更新的队伍id
const id = route.query.id;

// 用户填写的表单数据
const addTeamData = ref()

// 获取之前的队伍信息
onMounted(async () => {
  if (id <= 0) {
    showFailToast("加载队伍信息失败")
    return
  }
  const res = await myAxios.get('/team/get', {
    params: {
      id: id
    }
  })
  if (res.code === 0) {
    addTeamData.value = res.data
  } else {
    showFailToast("加载队伍信息失败")
  }
})
const minDate = new Date();

// 展示日期选择器
const showPicker = ref(false);
// 选择日期后回填数据并且关闭日期选择器
const onConfirm = ({ selectedValues }) => {
  addTeamData.value.expireTime = selectedValues.join('-');
  showPicker.value = false;
};

// 提交更新
const onSubmit = async () => {
  const postData = {
    ...addTeamData.value,
    status: parseInt(addTeamData.value.status),
  }
  // todo 前端参数校验
  const res = await myAxios.post('/team/update', postData)
  if (res.code === 0) {
    showToast("更新成功")
    router.push({
      path: "/team",
      replace: true
    })
  } else {
    showFailToast("更新失败")
  }
}
</script>

<template>
  <div id="teamUpdatePage">
    <van-form @submit="onSubmit">
      <van-cell-group inset>
        <van-field
            v-model="addTeamData.name"
            name="name"
            label="队伍名"
            placeholder="请输入队伍名"
            :rules="[{ required: true, message: '请输入队伍名' }]"
        />

        <van-field
            v-model="addTeamData.description"
            rows="1"
            autosize
            label="队伍描述"
            type="textarea"
            placeholder="请输入队伍描述"
        />

        <van-field
            v-model="addTeamData.expireTime"
            is-link
            readonly9
            name="datePicker"
            label="关闭加入时间"
            placeholder="请选择队伍关闭加入时间"
            @click="showPicker = true"
        />
        <van-popup v-model:show="showPicker" position="bottom">
          <van-date-picker
              type="date"
              title="选择过期时间"
              @confirm="onConfirm"
              @cancel="showPicker = false"
              :min-date="minDate"
          />
        </van-popup>

        <van-field name="radio" label="队伍状态">
          <template #input>
            <van-radio-group v-model="addTeamData.status" direction="horizontal">
              <van-radio name="0">公开</van-radio>
              <van-radio name="1">私有</van-radio>
              <van-radio name="2">加密</van-radio>
            </van-radio-group>
          </template>
        </van-field>

        <van-field
            v-if="addTeamData.status === '2'"
            v-model="addTeamData.password"
            type="password"
            name="password"
            label="密码"
            placeholder="请输入队伍密码"
            :rules="[{ required: true, message: '请输入密码' }]"
        />
      </van-cell-group>
      <div style="margin: 16px;">
        <van-button round block type="primary" native-type="submit">
          提交
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<style scoped>

</style>