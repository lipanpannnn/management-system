<template>
  <el-dialog
    v-model="dialogVisible"
    title="分配权限"
    width="700px"
    :before-close="handleClose"
  >
    <div class="permission-container">
      <!-- 权限树 -->
      <div class="permission-tree">
        <div class="tree-actions">
          <el-button type="text" size="small" @click="handleExpandAll">展开全部</el-button>
          <el-button type="text" size="small" @click="handleCollapseAll">折叠全部</el-button>
          <el-button type="text" size="small" @click="handleSelectAll">全选</el-button>
          <el-button type="text" size="small" @click="handleClearAll">清空</el-button>
        </div>

        <div class="tree-content">
          <el-tree
            ref="treeRef"
            :data="permissionTree"
            show-checkbox
            node-key="id"
            :props="treeProps"
            :default-checked-keys="checkedKeys"
            :check-strictly="false"
            default-expand-all
          />
        </div>
      </div>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">
          保存权限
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
  roleId: {
    type: [String, Number],
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'success'])

// 对话框显示控制
const dialogVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// 树引用
const treeRef = ref()

// 权限树数据
const permissionTree = ref([
  {
    id: 1,
    label: '系统管理',
    children: [
      {
        id: 11,
        label: '用户管理',
        children: [
          { id: 111, label: '用户查询' },
          { id: 112, label: '用户新增' },
          { id: 113, label: '用户修改' },
          { id: 114, label: '用户删除' }
        ]
      },
      {
        id: 12,
        label: '角色管理',
        children: [
          { id: 121, label: '角色查询' },
          { id: 122, label: '角色新增' },
          { id: 123, label: '角色修改' },
          { id: 124, label: '角色删除' }
        ]
      }
    ]
  },
  {
    id: 2,
    label: '内容管理',
    children: [
      {
        id: 21,
        label: '文章管理',
        children: [
          { id: 211, label: '文章查询' },
          { id: 212, label: '文章新增' },
          { id: 213, label: '文章编辑' },
          { id: 214, label: '文章删除' }
        ]
      }
    ]
  }
])

// 树配置
const treeProps = {
  children: 'children',
  label: 'label'
}

// 选中的权限
const checkedKeys = ref([])

// 提交状态
const submitting = ref(false)

// 监听角色ID变化
watch(() => props.roleId, (newVal) => {
  if (newVal) {
    loadRolePermissions(newVal)
  }
}, { immediate: true })

// 加载角色权限
const loadRolePermissions = (roleId) => {
  setTimeout(() => {
    // 根据角色ID返回不同的权限设置
    const permissions = {
      1: [1, 11, 111, 112, 113, 114, 12, 121, 122, 123, 124, 2, 21, 211, 212, 213, 214],
      2: [1, 11, 111, 12, 121, 2, 21, 211, 212],
      3: [2, 21, 211, 212, 213]
    }

    checkedKeys.value = permissions[roleId] || [1, 11, 111]
  }, 300)
}

// 展开全部
const handleExpandAll = () => {
  if (!treeRef.value) return
  const nodes = treeRef.value.store.nodesMap
  for (let node in nodes) {
    nodes[node].expanded = true
  }
}

// 折叠全部
const handleCollapseAll = () => {
  if (!treeRef.value) return
  const nodes = treeRef.value.store.nodesMap
  for (let node in nodes) {
    nodes[node].expanded = false
  }
}

// 全选
const handleSelectAll = () => {
  if (!treeRef.value) return

  const allKeys = []
  const getAllKeys = (nodes) => {
    nodes.forEach(node => {
      allKeys.push(node.id)
      if (node.children) {
        getAllKeys(node.children)
      }
    })
  }

  getAllKeys(permissionTree.value)
  treeRef.value.setCheckedKeys(allKeys)
  checkedKeys.value = allKeys
}

// 清空
const handleClearAll = () => {
  if (!treeRef.value) return
  treeRef.value.setCheckedKeys([])
  checkedKeys.value = []
}

// 提交权限
const handleSubmit = async () => {
  try {
    submitting.value = true

    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))

    console.log('保存权限:', {
      roleId: props.roleId,
      permissionIds: checkedKeys.value
    })

    ElMessage.success('权限分配成功')
    emit('success')
    handleClose()
  } catch {
    ElMessage.error('保存失败')
  } finally {
    submitting.value = false
  }
}

// 关闭对话框
const handleClose = () => {
  if (treeRef.value) {
    treeRef.value.setCheckedKeys([])
  }
  checkedKeys.value = []
  dialogVisible.value = false
}
</script>

<style scoped>
.permission-container {
  height: 400px;
}

.tree-actions {
  margin-bottom: 10px;
  display: flex;
  gap: 10px;
}

.tree-content {
  height: 350px;
  overflow-y: auto;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 10px;
}
</style>
