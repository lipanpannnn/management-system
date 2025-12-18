<script setup>
</script>
<template>
 <el-container class="layout-container">
 <el-header class="layout-header">Header</el-header>
 <el-container>
 <el-aside class="layout-aside">
 <el-menu
 default-active="/home"
 class="el-menu-vertical-demo"
 router
 >
 <el-menu-item index="/home">
 <el-icon>
 <HomeFilled/>
 </el-icon>
 <span>⾸⻚</span>
 </el-menu-item>
 <el-sub-menu index="/user-manage">
 <template #title>
 <el-icon>
 <UserFilled/>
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
 <router-view/>
 </el-main>
 <el-footer class="layout-footer">Footer</el-footer>
 </el-container>
 </el-container>
 </el-container>
</template>
