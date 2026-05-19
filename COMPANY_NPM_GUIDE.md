# 发布到公司私有 npm 的具体步骤

## 公司 npm 配置信息

- **私有 npm 地址：** `http://maven-local.tec-develop.cn/repository/tec-npm/`
- **已配置到：** `package.json` 的 `publishConfig.registry`

---

## 🚀 首次发布步骤

### 第 1 步：登录私有 npm

在终端执行以下命令：

```bash
cd /Users/gztd-03-01272/Desktop/tfg/mac-arco-components

npm login --registry=http://maven-local.tec-develop.cn/repository/tec-npm/
```

会提示输入：
- **Username:** （你的公司账号）
- **Password:** （你的密码）
- **Email:** （你的邮箱）

### 第 2 步：验证登录状态

```bash
npm whoami --registry=http://maven-local.tec-develop.cn/repository/tec-npm/
```

如果显示你的用户名，说明登录成功。

### 第 3 步：发布

```bash
# 方式 1：直接发布（推荐，会自动构建）
npm publish

# 方式 2：使用 npm scripts
npm run release:patch   # 发布补丁版本 1.0.0 -> 1.0.1
npm run release:minor   # 发布次版本 1.0.0 -> 1.1.0
npm run release:major   # 发布主版本 1.0.0 -> 2.0.0
```

### 第 4 步：验证发布

```bash
# 查看包信息
npm view mac-arco-components --registry=http://maven-local.tec-develop.cn/repository/tec-npm/

# 查看所有版本
npm view mac-arco-components versions --registry=http://maven-local.tec-develop.cn/repository/tec-npm/
```

---

## 📥 在 tfg-frontend 项目中使用

### 方式 1：配置项目的 .npmrc（推荐）

在 `tfg-frontend` 项目根目录创建或修改 `.npmrc` 文件：

```bash
cd /Users/gztd-03-01272/Desktop/tfg/tfg-frontend

# 创建 .npmrc 文件
cat > .npmrc << 'EOF'
registry=http://maven-local.tec-develop.cn/repository/tec-npm/
EOF

# 然后直接安装
npm install mac-arco-components
```

### 方式 2：安装时指定 registry

```bash
npm install mac-arco-components --registry=http://maven-local.tec-develop.cn/repository/tec-npm/
```

### 使用组件

```tsx
// 更新导入
import { MSelect, MRemoteSelect } from 'mac-arco-components';

// MSelect 使用（无变化）
<MSelect
  options={users}
  fieldNames={{ value: 'id', label: 'name' }}
  onChange={handleChange}
/>

// MRemoteSelect 使用（新方式 - 受控模式）
const [keyword, setKeyword] = useState('');
const { data, loading } = useRequest(
  async () => {
    const res = await request({
      url: '/api/users',
      params: { name: keyword },
    });
    return res.data.data;
  },
  { refreshDeps: [keyword] }
);

<MRemoteSelect
  options={data || []}
  loading={loading}
  onSearch={setKeyword}
  fieldNames={{ value: 'id', label: 'name' }}
/>
```

---

## 🔄 后续更新发布

### 更新版本并发布

```bash
cd /Users/gztd-03-01272/Desktop/tfg/mac-arco-components

# 方式 1：使用 npm scripts（推荐）
npm run release:patch   # 补丁版本
npm run release:minor   # 次版本
npm run release:major   # 主版本

# 方式 2：使用发布脚本
./publish.sh patch

# 方式 3：手动发布
npm run build
npm version patch
git push origin master --tags
npm publish
```

### 在项目中更新

```bash
cd /Users/gztd-03-01272/Desktop/tfg/tfg-frontend

# 更新到最新版本
npm update mac-arco-components

# 或安装指定版本
npm install mac-arco-components@1.0.1
```

---

## ⚠️ 常见问题

### Q1: 登录时提示 "Unable to authenticate"

**可能原因：**
1. 用户名或密码错误
2. 账号没有发布权限

**解决方法：**
- 确认账号密码正确
- 联系运维或前端负责人开通权限

### Q2: 发布时提示 "You do not have permission to publish"

**解决方法：**
1. 确认已登录：`npm whoami --registry=http://maven-local.tec-develop.cn/repository/tec-npm/`
2. 联系管理员添加发布权限
3. 检查包名是否已被占用

### Q3: 项目中安装失败

**解决方法：**
```bash
# 检查 registry 配置
npm config get registry

# 或在项目中创建 .npmrc
echo "registry=http://maven-local.tec-develop.cn/repository/tec-npm/" > .npmrc

# 然后重新安装
npm install mac-arco-components
```

### Q4: 如何查看已发布的版本？

```bash
npm view mac-arco-components versions --registry=http://maven-local.tec-develop.cn/repository/tec-npm/
```

---

## 📋 发布检查清单

发布前请确认：

- [ ] 代码已提交到 git
- [ ] 已更新 CHANGELOG.md
- [ ] 已运行 `npm run build` 构建成功
- [ ] 已登录私有 npm（`npm whoami`）
- [ ] package.json 中的版本号正确
- [ ] 已测试组件功能正常

---

## 🎯 快速命令参考

```bash
# 登录
npm login --registry=http://maven-local.tec-develop.cn/repository/tec-npm/

# 查看登录状态
npm whoami --registry=http://maven-local.tec-develop.cn/repository/tec-npm/

# 发布
npm publish

# 查看包信息
npm view mac-arco-components --registry=http://maven-local.tec-develop.cn/repository/tec-npm/

# 在项目中安装
npm install mac-arco-components --registry=http://maven-local.tec-develop.cn/repository/tec-npm/
```

---

## 📞 需要帮助？

如有问题，请：
1. 查看 [PUBLISH_GUIDE.md](./PUBLISH_GUIDE.md) - 完整发布指南
2. 查看 [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) - 快速参考
3. 联系前端负责人或运维负责人
