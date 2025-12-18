<template>
  <div class="home">
    <h1>欢迎使用管理系统</h1>
    <p>请从左侧菜单选择功能模块</p>

    <div class="features">
      <el-card class="feature-card">
        <h3>📊 数据管理</h3>
        <p>查看和管理用户数据</p>
        <el-button type="primary" @click="$router.push('/user-manage')">
          进入用户管理
        </el-button>
      </el-card>

      <el-card class="feature-card">
        <h3>📋 表格示例</h3>
        <p>Element Plus 表格组件演示</p>
        <el-button type="primary" @click="$router.push('/element-demo')">
          查看表格示例
        </el-button>
      </el-card>
    </div>
  </div>
</template>

<style scoped>
.home {
  padding: 20px;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.feature-card {
  text-align: center;
  padding: 30px 20px;
}

.feature-card h3 {
  margin-bottom: 10px;
  color: #409eff;
}
</style>
