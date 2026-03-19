<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 侧边栏 -->
    <aside class="fixed top-0 left-0 w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
      <div class="p-6 border-b border-gray-200">
        <h1 class="text-xl font-bold text-emerald-800">快乐老家律所后台</h1>
        <p class="text-sm text-gray-500 mt-1">管理系统</p>
      </div>
      <nav class="flex-1 px-4 py-4">
        <ul class="space-y-2">
          <li>
            <a href="#" class="flex items-center px-4 py-3 text-emerald-800 bg-emerald-50 rounded-lg font-medium">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              律师管理
            </a>
          </li>
          <li>
            <router-link to="/" class="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
              返回官网
            </router-link>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- 主内容区 -->
    <main class="ml-64 p-8">
      <div class="max-w-6xl mx-auto">
        <!-- 页面标题 -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-800">律师管理</h2>
          <p class="text-gray-500 mt-1">管理律师团队信息</p>
        </div>

        <!-- 新增律师表单 -->
        <div class="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 class="text-xl font-semibold text-gray-800 mb-4">新增律师</h3>
          <form @submit.prevent="addNewLawyer" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">姓名</label>
              <input 
                v-model="newLawyer.name" 
                type="text" 
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                placeholder="请输入律师姓名"
                required
              >
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">头衔/执业领域</label>
              <input 
                v-model="newLawyer.title" 
                type="text" 
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                placeholder="请输入头衔或执业领域"
                required
              >
            </div>
            <div class="md:col-span-2 flex justify-end">
              <button 
                type="submit" 
                class="bg-emerald-600 text-white px-6 py-3 rounded-md hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors"
              >
                保存
              </button>
            </div>
          </form>
        </div>

        <!-- 律师列表 -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">头像</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">姓名</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">头衔</th>
                  <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="lawyer in lawyers" :key="lawyer.id" class="hover:bg-gray-50 transition-colors">
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ lawyer.id }}</td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <img :src="lawyer.avatar" alt="律师头像" class="w-12 h-12 rounded-full object-cover">
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ lawyer.name }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ lawyer.title }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                      @click="confirmDelete(lawyer.id)" 
                      class="text-red-600 hover:text-red-900 transition-colors"
                    >
                      删除
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getLawyers, addLawyer, deleteLawyer } from '../utils/localStorage'

const lawyers = ref([])
const newLawyer = ref({
  name: '',
  title: ''
})

onMounted(() => {
  loadLawyers()
})

const loadLawyers = () => {
  lawyers.value = getLawyers()
}

const addNewLawyer = () => {
  if (newLawyer.value.name && newLawyer.value.title) {
    addLawyer(newLawyer.value)
    loadLawyers()
    // 重置表单
    newLawyer.value = {
      name: '',
      title: ''
    }
  }
}

const confirmDelete = (id) => {
  if (confirm('确定要删除这位律师吗？')) {
    deleteLawyer(id)
    loadLawyers()
  }
}
</script>

<style scoped>
/* 响应式布局 */
@media (max-width: 768px) {
  main {
    margin-left: 0;
    padding: 1rem;
  }
  
  aside {
    display: none;
  }
}
</style>