<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { Expand, Fold, HomeFilled, UserFilled, ArrowDown, Key } from '@element-plus/icons-vue'

const route = useRoute()
const activeMenu = ref(route.path || '/')
const isCollapse = ref(false)
const openKeys = ref([])

// 根据路由设置激活项与展开父项
watch(route, (to) => {
  activeMenu.value = to.path || '/'
  // 用户管理相关页面展开菜单
  if (to.path.includes('/user') || to.path.includes('/element-demo')) {
    openKeys.value = ['user-manage']
  } else {
    openKeys.value = []
  }
}, { immediate: true })

// 用于在 collapse 状态变化时强制 menu 重新渲染
const menuKey = computed(() => `${activeMenu.value}-${isCollapse.value ? 'c' : 'o'}`)

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}
</script>

<template>
  <el-container class="layout-container">
    <el-header class="layout-header">
      <div class="header-content">
        <div class="logo">
          <el-icon @click="toggleCollapse" class="collapse-icon">
            <component :is="isCollapse ? Expand : Fold" />
          </el-icon>
          <img class="brand-logo" src="https://element-plus.org/images/element-plus-logo.svg" alt="logo" />
          <h2 v-show="!isCollapse" class="brand-title">管理系统</h2>
        </div>

        <div class="header-right">
          <el-dropdown>
            <span class="el-dropdown-link">
              <el-avatar size="small" src="https://i.pravatar.cc/150?img=3" />
              <span v-show="!isCollapse" class="username">管理员</span>
              <el-icon class="el-icon--right"><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>个人信息</el-dropdown-item>
                <el-dropdown-item>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </el-header>

    <el-container style="height: calc(100vh - 60px);">
      <el-aside
        class="layout-aside"
        :class="{ 'el-aside--collapse': isCollapse }"
        :width="isCollapse ? '64px' : '250px'"
      >
        <el-menu
          :key="menuKey"
          :default-active="activeMenu"
          :default-openeds="openKeys"
          class="el-menu-vertical-demo"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409eff"
          :collapse="isCollapse"
          :collapse-transition="false"
          :unique-opened="true"
          router
        >
          <!-- 首页 -->
          <el-menu-item index="/">
            <el-icon><HomeFilled /></el-icon>
            <template #title><span>首页</span></template>
          </el-menu-item>

          <!-- 用户管理子菜单 -->
          <el-sub-menu index="user-manage">
            <template #title>
              <el-icon><UserFilled /></el-icon>
              <span>用户管理</span>
            </template>

            <!-- 用户信息 -->
            <el-menu-item index="/user-manage">
              <span>用户信息</span>
            </el-menu-item>

            <!-- 示例代码 -->
            <el-menu-item index="/element-demo">
              <span>示例代码</span>
            </el-menu-item>
          </el-sub-menu>

          <!-- 角色管理 -->
          <el-menu-item index="/role-manage">
            <el-icon><Key /></el-icon>
            <template #title><span>角色管理</span></template>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <el-container>
        <el-main class="layout-main">
          <router-view />
        </el-main>

        <el-footer class="layout-footer">
          <div class="footer-content">© 2025 管理系统 - 专注于提供优秀的管理体验</div>
        </el-footer>
      </el-container>
    </el-container>
  </el-container>
</template>

<style scoped>
/* 整页铺满 */
.layout-container {
  height: 100vh;
  border: none;
  margin: 0;
  padding: 0;
}

/* 头部 */
.layout-header {
  height: 60px;
  background-color: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  padding: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.brand-title {
  color: #409eff;
  margin: 0;
  font-weight: 600;
  font-size: 18px;
}

.collapse-icon {
  font-size: 20px;
  cursor: pointer;
  color: #409eff;
  transition: color 0.3s;
}

.collapse-icon:hover {
  color: #337ecc;
}

/* 右上头像 */
.header-right {
  display: flex;
  align-items: center;
}

.el-dropdown-link {
  cursor: pointer;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s;
}

.el-dropdown-link:hover {
  color: #409eff;
}

/* 侧栏 */
.layout-aside {
  background-color: #304156;
  transition: width 0.3s ease;
  height: 100%;
  overflow: hidden;
}

.el-aside--collapse {
  width: 64px !important;
}

.layout-aside:not(.el-aside--collapse) {
  width: 250px !important;
}

/* 菜单 */
.el-menu-vertical-demo {
  width: 100%;
  border: none;
  height: 100%;
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 250px;
}

/* 主体与页脚 */
.layout-main {
  background-color: #f0f2f5;
  padding: 20px;
  overflow: auto;
  min-height: calc(100vh - 110px);
}

.layout-footer {
  height: 50px;
  background-color: #ffffff;
  border-top: 1px solid #eee;
  padding: 0 20px;
  display: flex;
  align-items: center;
}

.footer-content {
  width: 100%;
  text-align: center;
  color: #888;
  font-size: 14px;
}

/* 细节 */
.username {
  margin-left: 8px;
  font-size: 14px;
}

.el-icon--right {
  margin-left: 4px;
}

/* 响应式 */
@media screen and (max-width: 768px) {
  .layout-aside {
    width: 60px !important;
  }

  .brand-title {
    font-size: 16px;
  }

  .header-content {
    padding: 0 12px;
  }

  .layout-main {
    padding: 12px;
  }
}

/* 滚动条样式 */
.layout-main::-webkit-scrollbar {
  width: 6px;
}

.layout-main::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.layout-main::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.layout-main::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
