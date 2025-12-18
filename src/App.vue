<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Expand, Fold } from '@element-plus/icons-vue'
const route = useRoute()
const activeMenu = ref(route.path)
const isCollapse = ref(false)
// 监听路由变化
watch(route, (to) => {
 activeMenu.value = to.path
}, { immediate: true })
// 切换菜单折叠状态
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
 <h2 v-show="!isCollapse">管理系统</h2>
 </div>
 <div class="header-right">
 <el-dropdown>
 <span class="el-dropdown-link">
 <el-avatar size="small" src="https://cube.elemecdn.com/3/7
c/3ea6beec64369c2642b92c6726f1epng.png" />
 <span class="username">管理员</span>
 <el-icon class="el-icon--right">
 <arrow-down />
 </el-icon>
 </span>
 <template #dropdown>
 <el-dropdown-menu>
 <el-dropdown-item>个⼈信息</el-dropdown-item>
 <el-dropdown-item>退出登录</el-dropdown-item>
 </el-dropdown-menu>
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
Vue
26
 </template>
 </el-dropdown>
 </div>
 </div>
 </el-header>
 <el-container>
 <el-aside
 class="layout-aside"
 :class="{ 'collapsed': isCollapse }"
 :width="isCollapse ? '64px' : '250px'"
 >
 <el-menu
 :default-active="activeMenu"
 class="el-menu-vertical-demo"
 router
 background-color="#304156"
 text-color="#bfcbd9"
 active-text-color="#409eff"
 :collapse="isCollapse"
 :collapse-transition="false"
 >
 <el-menu-item index="/home">
 <el-icon>
 <HomeFilled />
 </el-icon>
 <template #title>
 <span>⾸⻚</span>
 </template>
 </el-menu-item>
 <el-sub-menu index="/user-manage">
 <template #title>
 <el-icon>
 <UserFilled />
 </el-icon>
 <span>⽤户管理</span>
 </template>
 <el-menu-item index="/user">⽤户信息</el-menu-item>
 <el-menu-item index="/demo1">示例代码</el-menu-item>
 </el-sub-menu>
 </el-menu>
 </el-aside>
 <el-container>
 <el-main class="layout-main">
 <router-view />
 </el-main>
 <el-footer class="layout-footer">
 <div class="footer-content">
 © 2025 管理系统 - 专注于提供优秀的管理体验
4546
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
72
73
74
75
76
77
78
79
80
81
82
83
84
85
86
87
88
89
90
91
92
27
 </div>
 </el-footer>
 </el-container>
 </el-container>
 </el-container>
</template>
<style scoped>
.layout-container {
 height: 100vh;
 border: none;
}
.layout-header {
 height: 60px;
 background-color: #ffffff;
 box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
 padding: 0 20px;
 z-index: 1000;
}
.header-content {
 display: flex;
 justify-content: space-between;
 align-items: center;
 height: 100%;
}
.logo {
 display: flex;
 align-items: center;
 gap: 15px;
}
.collapse-icon {
 font-size: 20px;
 cursor: pointer;
 color: #409eff;
}
.logo h2 {
 color: #409eff;
 margin: 0;
 font-weight: 600;
}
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
}
.layout-aside {
 background-color: #304156;
 transition: width 0.3s ease;
 height: calc(100vh - 60px);
}
.layout-aside:not(.el-aside--collapse) {
 width: 250px;
}
.el-aside--collapse {
 width: 64px;
}
.el-menu-vertical-demo {
 width: 100%;
 border: none;
}
.layout-main {
 background-color: #f0f2f5;
 padding: 20px;
 overflow: auto;
}
.layout-footer {
 height: 50px;
 background-color: #ffffff;
 border-top: 1px solid #eee;
 padding: 0 20px;
}
.footer-content {
 height: 100%;
 display: flex;
 align-items: center;
 justify-content: center;

 color: #888;
 font-size: 14px;
}
.username {
 margin-left: 5px;
}
/* 响应式设计 */
@media screen and (max-width: 768px) {
 .layout-aside {
 width: 60px;
 }

 .logo h2 {
 font-size: 16px;
 }
}
</style>
