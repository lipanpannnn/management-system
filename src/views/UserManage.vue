<template>
  <el-card>
    <!-- 搜索区域 -->
    <el-form :inline="true" :model="queryParam">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-form-item label="姓名">
            <el-input
              v-model="queryParam.name"
              placeholder="请输入姓名"
              @keyup.enter="handleSearch"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="性别" style="width: 250px">
            <el-select v-model="queryParam.sex" placeholder="请选择性别">
              <el-option label="男" :value="1" />
              <el-option label="女" :value="2" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item>
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <!-- 操作区域 -->
    <el-row>
      <el-col :span="1.5">
        <el-button type="primary" @click="handleAdd">新增</el-button>
      </el-col>
    </el-row>

    <!-- 表格内容 -->
    <el-table :data="userList" stripe style="width: 100%; margin-top: 10px">
      <el-table-column prop="id" label="序号" />
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="sex" label="性别">
        <template #default="scope">
          <el-tag v-if="scope.row.sex === 1" type="success">男</el-tag>
          <el-tag v-else-if="scope.row.sex === 2" type="warning">女</el-tag>
          <el-tag v-else>未知</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="age" label="年龄" />
      <el-table-column fixed="right" label="操作" min-width="120">
        <template #default="scope">
          <el-button link type="primary" size="small" @click="handleEdit(scope.row)">
            编辑
          </el-button>
          <el-button link type="primary" size="small" @click="handleDelete(scope.row)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页内容 -->
    <el-pagination
      background
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      :page-size="pageSize"
      :current-page="currentPage"
      :page-sizes="[5, 10, 20]"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
      size="small"
    />

    <!-- 表单区域 -->
    <el-dialog
      :title="title"
      v-model="showDialog"
      width="600"
      @close="handleCancel"
    >
      <el-form
        :model="form"
        ref="formRef"
        :rules="rules"
        label-width="80px"
      >
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="性别">
          <el-radio-group v-model="form.sex">
            <el-radio :value="1">男</el-radio>
            <el-radio :value="2">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="年龄">
          <el-input v-model="form.age" placeholder="请输入年龄" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="handleSubmit">提交</el-button>
        </div>
      </template>
    </el-dialog>
  </el-card>
</template>

<script setup>
import { ref, reactive } from "vue"

// 表格数据
const userList = ref([
  { id: 1, name: "刘备", sex: 1, age: "18" },
  { id: 2, name: "孙尚香", sex: 2, age: "20" },
  { id: 3, name: "关羽", sex: 1, age: "19" },
  { id: 4, name: "张飞", sex: 1, age: "18" },
  { id: 5, name: "赵云", sex: 1, age: "18" },
  { id: 6, name: "马超", sex: 1, age: "18" },
])

// 分页相关数据
const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(6)

// 查询条件
const queryParam = reactive({
  name: undefined,
  sex: undefined
})

// 表单相关
const showDialog = ref(false)
const title = ref('')
const formRef = ref()
const form = reactive({
  id: undefined,
  name: undefined,
  sex: undefined,
  age: undefined,
})

const rules = reactive({
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
})

// 处理编辑操作
function handleEdit(user) {
  console.log("编辑", user)
  title.value = '修改用户'
  Object.assign(form, user)
  showDialog.value = true
}

// 处理删除操作
function handleDelete(user) {
  console.log("删除", user)
}

// 处理页码变化
function handleCurrentChange(page) {
  currentPage.value = page
  console.log("当前页:", page)
}

// 处理每页条数变化
function handleSizeChange(size) {
  pageSize.value = size
  console.log("每页条数:", size)
  // 重置到第一页
  currentPage.value = 1
}

// 查询方法
function handleSearch() {
  console.log("查询条件:", queryParam)
}

// 重置方法
function handleReset() {
  queryParam.name = undefined
  queryParam.sex = undefined
}

// 新增方法
function handleAdd() {
  console.log("新增")
  // 清空表单数据
  resetForm()
  title.value = '新增用户'
  showDialog.value = true
}

// 提交方法
function handleSubmit() {
  console.log("提交", form)
  // 表单校验
  formRef.value.validate((valid) => {
    if (valid) {
      // 提交表单
      console.log("提交表单")
    } else {
      console.log("表单验证失败")
    }
  })
}

// 取消方法
function handleCancel() {
  // 关闭对话框
  showDialog.value = false
  // 清空并重置表单
  resetForm()
}

// 重置表单方法
function resetForm() {
  // 清空表单数据
  Object.assign(form, {
    id: undefined,
    name: undefined,
    sex: undefined,
    age: undefined
  })

  // 重置表单验证状态
  if (formRef.value) {
    formRef.value.resetFields()
  }
}
</script>

<style scoped>
.el-pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>
