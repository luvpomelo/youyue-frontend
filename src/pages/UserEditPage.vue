<template>
  <div class="avatar">
    <van-image
        v-if="editUser.editKey === 'avatarUrl'"
        width="10rem"
        radius="5px"
        height="10rem"
        fit="cover"
        :src="editUser.currentValue"
    />
  </div>
  <van-form @submit="onSubmit">
    <van-field
          v-model="editUser.currentValue"
          :name="editUser.editKey"
          :label="editUser.editName"
          :placeholder="`请输入${editUser.editName}`"
          :rules="[{ required: true, message: `${editUser.editName}不能为空`}]"
      />
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit">
        提交
      </van-button>
    </div>
  </van-form>
</template>

<script setup lang="ts">
import {useRoute, useRouter} from "vue-router";
import {ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showSuccessToast} from "vant";
import {getCurrentUser} from "../services/user.ts";
import 'vant/es/toast/style'

const route = useRoute();
const router = useRouter();

const editUser = ref({
  editKey: route.query.editKey,
  currentValue: route.query.currentValue,
  editName: route.query.editName
})

const onSubmit = async () => {
  const CurrentUser = await getCurrentUser();
  if (!CurrentUser) return;
  const res = await myAxios.post('/user/update', {
    'id': CurrentUser.id,
    [editUser.value.editKey as string]: editUser.value.currentValue
  })
  if (res.code === 0 && res.data > 0) {
    showSuccessToast('修改成功');
    router.back();
  } else {
    showSuccessToast('修改失败');
  }
};
</script>

<style scoped>
.avatar {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>