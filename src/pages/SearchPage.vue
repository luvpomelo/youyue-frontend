<script setup lang="ts">
import { ref } from 'vue';
import {useRouter} from "vue-router";

const searchText = ref('');
const router = useRouter();

const originTagList = [
  {
    text: '性别',
    children: [
      { text: '男', id: '男' },
      { text: '女', id: '女' },
    ],
  },
  {
    text: '专业',
    children: [
      { text: '法语', id: '法语' },
      { text: '汉语言文学', id: '汉语言文学' },
      { text: '会计', id: '会计' },
      { text: '英语', id: '英语' },
    ],
  },
]

// 标签列表
let tagList = ref(originTagList);

/**
 * 搜索过滤
 */
const onSearch = () => {
  tagList.value = originTagList.map(parentTag => {
    const tempChildren = [...parentTag.children];
    const tempParentTag = { ...parentTag};
    tempParentTag.children = tempChildren.filter(item => item.text.includes(searchText.value));
    return tempParentTag;
  })
}

const onCancel = () => {
  searchText.value = '';
  tagList.value = originTagList;
}

// 已选中的标签
const activeId = ref([]);
const activeIndex = ref(0);

// 移除标签
const doClose = (tag) => {
  activeId.value = activeId.value.filter(item => {
    return item != tag
  })
}

const doSearchResult = () => {
  router.push({
    path: '/user/list',
    query: {
      tags: activeId.value
    }
  })
}
</script>

<template>
  <form action="/">
    <van-search
        v-model="searchText"
        show-action
        placeholder="请输入要搜索的标签"
        @search="onSearch"
        @cancel="onCancel"
    />
  </form>

  <van-divider content-position="left">已选标签</van-divider>
  <div v-if="activeId.length == 0">请选择标签</div>
  <van-row gutter="16" style="margin-left: 8px">
    <van-col v-for="tag in activeId" style="padding-top: 8px">
      <van-tag  closeable size="medium" type="primary" @close="doClose(tag)">
        {{ tag }}
      </van-tag>
    </van-col>
  </van-row>
  <van-divider content-position="left">选择标签</van-divider>
  <van-tree-select
      v-model:active-id="activeId"
      v-model:main-active-index="activeIndex"
      :items="tagList"
  />
  <div style="margin-left: 12px; margin-right: 12px; margin-top: 10px">
    <van-button block color="green" type="primary" @click="doSearchResult">搜索</van-button>
  </div>

</template>

<style scoped>

</style>