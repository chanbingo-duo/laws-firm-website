<template>
  <div class="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
    <!-- 导航栏 -->
    <nav class="fixed top-0 left-0 right-0 z-50 glass-effect-dark">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <div class="flex items-center">
          <h1 class="text-2xl font-bold text-white">快乐老家律师事务所</h1>
        </div>
        <div class="hidden md:flex space-x-8">
          <router-link to="/" class="text-white hover:text-emerald-300 transition-colors">首页</router-link>
          <a href="#team" class="text-white hover:text-emerald-300 transition-colors">律师团队</a>
          <router-link to="/admin" class="text-white hover:text-emerald-300 transition-colors">进入后台</router-link>
        </div>
      </div>
    </nav>

    <!-- Hero区域 -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-emerald-900 to-emerald-700 opacity-90"></div>
      <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596485349678-9429416e9770?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-20"></div>
      
      <div class="relative z-10 text-center text-white px-4">
        <h2 class="text-4xl md:text-6xl font-bold mb-6 breathe">专业成就信任，为您保驾护航</h2>
        <p class="text-lg md:text-xl mb-10 max-w-2xl mx-auto">快乐老家律师事务所致力于为客户提供专业、高效、优质的法律服务</p>
        <button @click="contactUs" class="bg-white text-emerald-800 px-8 py-3 rounded-full font-semibold hover:bg-emerald-100 transition-colors">
          立即咨询
        </button>
      </div>
    </section>

    <!-- 律师团队区域 -->
    <section id="team" class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-emerald-800 mb-4">律师团队</h2>
          <div class="w-20 h-1 bg-emerald-500 mx-auto"></div>
          <p class="mt-6 text-gray-600 max-w-2xl mx-auto">我们拥有一支专业、经验丰富的律师团队，为您提供全方位的法律服务</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="lawyer in lawyers" :key="lawyer.id" class="bg-white rounded-lg shadow-lg overflow-hidden transition-transform hover:-translate-y-2">
            <div class="p-6">
              <div class="flex justify-center mb-6">
                <img :src="lawyer.avatar" alt="律师头像" class="w-32 h-32 rounded-full object-cover border-4 border-emerald-100">
              </div>
              <h3 class="text-xl font-bold text-center text-gray-800 mb-2">{{ lawyer.name }}</h3>
              <p class="text-center text-emerald-600 font-medium">{{ lawyer.title }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 页脚 -->
    <footer class="bg-emerald-800 text-white py-12">
      <div class="container mx-auto px-4">
        <div class="text-center">
          <h2 class="text-2xl font-bold mb-4">快乐老家律师事务所</h2>
          <p class="mb-2">专业成就信任，为您保驾护航</p>
          <p class="text-emerald-300 text-sm">© 2026 快乐老家律师事务所 版权所有</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getLawyers } from '../utils/localStorage'

const lawyers = ref([])

onMounted(() => {
  // 从LocalStorage获取律师数据
  lawyers.value = getLawyers()
  
  // 监听localStorage变化，实时更新
  window.addEventListener('storage', () => {
    lawyers.value = getLawyers()
  })
})

// 立即咨询功能
const contactUs = () => {
  // 可以根据需求实现具体的咨询功能，例如：
  // 1. 显示联系表单模态框
  // 2. 跳转到联系页面
  // 3. 直接打开邮件客户端
  alert('感谢您的咨询！请通过以下方式联系我们：\n电话：13160669364\n邮箱：13160669364@163.com')
}
</script>

<style scoped>
/* 响应式导航栏 */
@media (max-width: 768px) {
  nav {
    padding: 0.75rem 1rem;
  }
  
  h1 {
    font-size: 1.5rem;
  }
}
</style>