<template>
  <el-dialog
    v-model="dialogVisible"
    :title="dialogTitle"
    width="600px"
    :before-close="handleClose"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="100px"
    >
      <el-form-item label="角色名称" prop="roleName">
        <el-input
          v-model="form.roleName"
          placeholder="请输入角色名称"
          clearable
        />
      </el-form-item>

      <el-form-item label="权限字符" prop="roleKey">
        <el-input
          v-model="form.roleKey"
          placeholder="请输入权限字符"
          clearable
        />
      </el-form-item>

      <el-form-item label="显示顺序" prop="roleSort">
        <el-input-number
          v-model="form.roleSort"
          :min="0"
          :max="999"
          controls-position="right"
          style="width: 200px"
        />
      </el-form-item>

      <el-form-item label="状态">
        <el-radio-group v-model="form.status">
          <el-radio :label="1">正常</el-radio>
          <el-radio :label="0">停用</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="菜单权限">
        <div class="menu-tree">
          <el-tree
            ref="treeRef"
            :data="menuTree"
            show-checkbox
            node-key="id"
            :props="treeProps"
            :default-checked-keys="form.menuIds"
            :check-strictly="false"
            default-expand-all
          />
        </div>
      </el-form-item>

      <el-form-item label="备注">
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="3"
          placeholder="请输入备注"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">
          确定
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  modelValue: Boolean,
  dialogType: {
    type: String,
    default: 'add'
  },
  formData: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:modelValue', 'success'])

// 对话框显示控制
const dialogVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// 对话框标题
const dialogTitle = computed(() => {
  return props.dialogType === 'add' ? '新增角色' : '编辑角色'
})

// 表单引用
const formRef = ref()
const treeRef = ref()

// 表单数据
const form = ref({
  roleName: '',
  roleKey: '',
  roleSort: 0,
  status: 1,
  menuIds: [],
  remark: ''
})

// 菜单树数据
const menuTree = ref([
  {
    id: 1,
    label: '系统管理',
    children: [
      { id: 11, label: '用户管理' },
      { id: 12, label: '角色管理' },
      { id: 13, label: '菜单管理' }
    ]
  },
  {
    id: 2,
    label: '内容管理',
    children: [
      { id: 21, label: '文章管理' },
      { id: 22, label: '分类管理' }
    ]
  }
])

// 树配置
const treeProps = {
  children: 'children',
  label: 'label'
}

// 表单验证规则
const rules = {
  roleName: [
    { required: true, message: '请输入角色名称', trigger: 'blur' }
  ],
  roleKey: [
    { required: true, message: '请输入权限字符', trigger: 'blur' }
  ]
}

// 提交状态
const submitting = ref(false)

// 监听表单数据变化
watch(
  () => props.formData,
  (newVal) => {
    form.value = {
      roleName: '',
      roleKey: '',
      roleSort: 0,
      status: 1,
      menuIds: [],
      remark: '',
      ...newVal
    }
  },
  { immediate: true }
)

// 提交表单
const handleSubmit = async () => {
  try {
    await formRef.value.validate()

    // 获取选中的菜单ID
    const checkedKeys = treeRef.value?.getCheckedKeys() || []

    submitting.value = true

    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))

    const submitData = {
      ...form.value,
      menuIds: checkedKeys
    }

    console.log('提交数据:', submitData)

    ElMessage.success(props.dialogType === 'add' ? '新增成功' : '更新成功')
    emit('success')
    handleClose()
  } catch {
    // 验证失败
  } finally {
    submitting.value = false
  }
}

// 关闭对话框
const handleClose = () => {
  formRef.value?.resetFields()
  dialogVisible.value = false
}
</script>

<style scoped>
.menu-tree {
  max-height: 300px;
  overflow-y: auto;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 10px;
}
</style>
