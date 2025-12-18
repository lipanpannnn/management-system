<template>
  <div class="role-management">
    <!-- 面包屑导航 -->
    <el-breadcrumb separator="/" class="breadcrumb">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>系统管理</el-breadcrumb-item>
      <el-breadcrumb-item>角色管理</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 搜索区域 -->
    <el-card shadow="never" class="search-card">
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="角色名称">
          <el-input
            v-model="searchForm.roleName"
            placeholder="请输入角色名称"
            clearable
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable>
            <el-option label="正常" value="1" />
            <el-option label="停用" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 操作按钮区域 -->
    <div class="operation-buttons">
      <el-button type="primary" @click="handleAdd">新增角色</el-button>
      <el-button type="danger" :disabled="selectedRows.length === 0" @click="handleBatchDelete">
        批量删除
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="roleList"
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column prop="id" label="ID" width="80" align="center" />
      <el-table-column prop="roleName" label="角色名称" min-width="150" />
      <el-table-column prop="roleKey" label="权限字符" width="120" align="center" />
      <el-table-column prop="roleSort" label="排序" width="100" align="center" />
      <el-table-column prop="status" label="状态" width="100" align="center">
        <template #default="{ row }">
          <el-switch
            v-model="row.status"
            :active-value="1"
            :inactive-value="0"
            @change="handleStatusChange(row)"
          />
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="180" />
      <el-table-column prop="remark" label="备注" min-width="200" />
      <el-table-column label="操作" width="200" fixed="right" align="center">
        <template #default="{ row }">
          <el-button type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button type="success" size="small" @click="handlePermission(row)">权限</el-button>
          <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination">
      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 角色表单对话框 -->
    <RoleFormDialog
      v-model="dialogVisible"
      :dialog-type="dialogType"
      :form-data="currentRole"
      @success="handleDialogSuccess"
    />

    <!-- 权限分配对话框 -->
    <PermissionDialog
      v-model="permissionDialogVisible"
      :role-id="currentRoleId"
      @success="handlePermissionSuccess"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import RoleFormDialog from './RoleForm.vue'
import PermissionDialog from './PermissionDialog.vue'

// 模拟数据
const mockRoles = [
  { id: 1, roleName: '超级管理员', roleKey: 'admin', roleSort: 1, status: 1, createTime: '2023-01-01', remark: '拥有所有权限' },
  { id: 2, roleName: '普通管理员', roleKey: 'manager', roleSort: 2, status: 1, createTime: '2023-01-02', remark: '拥有部分权限' },
  { id: 3, roleName: '编辑人员', roleKey: 'editor', roleSort: 3, status: 1, createTime: '2023-01-03', remark: '负责内容编辑' }
]

// 搜索表单
const searchForm = reactive({
  roleName: '',
  status: ''
})

// 分页配置
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

// 数据状态
const loading = ref(false)
const roleList = ref([])
const selectedRows = ref([])

// 对话框控制
const dialogVisible = ref(false)
const permissionDialogVisible = ref(false)
const dialogType = ref('add')
const currentRole = ref({})
const currentRoleId = ref('')

// 初始化加载数据
onMounted(() => {
  loadRoleList()
})

// 加载角色列表
const loadRoleList = () => {
  loading.value = true
  setTimeout(() => {
    let filtered = [...mockRoles]

    if (searchForm.roleName) {
      filtered = filtered.filter(role =>
        role.roleName.includes(searchForm.roleName)
      )
    }

    if (searchForm.status) {
      filtered = filtered.filter(role => role.status === Number(searchForm.status))
    }

    roleList.value = filtered
    pagination.total = filtered.length
    loading.value = false
  }, 300)
}

// 搜索
const handleSearch = () => {
  loadRoleList()
}

// 重置
const handleReset = () => {
  searchForm.roleName = ''
  searchForm.status = ''
  loadRoleList()
}

// 新增角色
const handleAdd = () => {
  dialogType.value = 'add'
  currentRole.value = {}
  dialogVisible.value = true
}

// 编辑角色
const handleEdit = (row) => {
  dialogType.value = 'edit'
  currentRole.value = { ...row }
  dialogVisible.value = true
}

// 分配权限
const handlePermission = (row) => {
  currentRoleId.value = row.id
  permissionDialogVisible.value = true
}

// 删除角色
const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除角色 "${row.roleName}" 吗？`,
      '删除确认',
      { type: 'warning' }
    )

    ElMessage.success('删除成功')
  } catch {
    // 用户取消
  }
}

// 批量删除
const handleBatchDelete = async () => {
  if (selectedRows.value.length === 0) return

  try {
    await ElMessageBox.confirm(
      `确定要删除选中的 ${selectedRows.value.length} 个角色吗？`,
      '批量删除确认',
      { type: 'warning' }
    )

    ElMessage.success('批量删除成功')
    selectedRows.value = []
  } catch {
    // 用户取消
  }
}

// 状态变更
const handleStatusChange = async (row) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300))
    ElMessage.success('状态更新成功')
  } catch {
    row.status = row.status === 1 ? 0 : 1
  }
}

// 表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 分页大小改变
const handleSizeChange = (size) => {
  pagination.pageSize = size
  pagination.currentPage = 1
  loadRoleList()
}

// 页码改变
const handleCurrentChange = () => {
  loadRoleList()
}

// 对话框成功回调
const handleDialogSuccess = () => {
  dialogVisible.value = false
  loadRoleList()
}

// 权限分配成功回调
const handlePermissionSuccess = () => {
  permissionDialogVisible.value = false
  ElMessage.success('权限分配成功')
}
</script>

<style scoped>
.role-management {
  padding: 20px;
}

.breadcrumb {
  margin-bottom: 20px;
}

.search-card {
  margin-bottom: 20px;
}

.operation-buttons {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
