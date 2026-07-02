# GitBook 文档使用指南

## 📁 文档结构

```
docs/
├── README.md                    # 文档首页
├── SUMMARY.md                   # 目录配置（GitBook 核心文件）
├── getting-started/             # 快速开始
│   ├── installation.md          # 安装配置
│   └── quick-start.md           # 快速上手
├── components/                  # 组件文档
│   ├── MTable.md               # 可编辑表格
│   ├── MSelect.md              # 增强版 Select
│   ├── MRemoteSelect.md        # 远程搜索 Select
│   ├── MFormItem.md            # 增强版 FormItem
│   ├── MEditorCore.md          # 富文本编辑器
│   └── MFloatingNav.md         # 悬浮导航球
├── advanced/                    # 高级用法
│   ├── styling.md              # 自定义样式
│   ├── i18n.md                 # 国际化配置
│   └── performance.md          # 性能优化
├── faq.md                       # 常见问题
└── CHANGELOG.md                 # 更新日志
```

## 🚀 使用方式

### 方式一：GitBook.com（推荐）

**适合：需要在线托管、团队协作**

#### 1. 注册账号

访问 https://www.gitbook.com 注册账号

#### 2. 创建空间

1. 点击 "New Space"
2. 选择 "Import from Git"
3. 连接你的 Git 仓库
4. 选择分支（main）
5. 指定文档目录：`docs`

#### 3. 自动同步

每次 push 代码后，GitBook 会自动同步并构建文档。

#### 4. 访问文档

GitBook 会提供一个 URL，如：`https://yourorg.gitbook.io/mac-arco-components`

#### 5. 配置访问权限

- Public：任何人可访问
- Private：需要登录（收费功能）
- Internal：团队内部可访问

### 方式二：本地预览

**适合：开发阶段、离线使用**

#### 1. 安装 GitBook CLI

```bash
npm install -g gitbook-cli
```

#### 2. 初始化（首次使用）

```bash
cd docs
gitbook init
```

#### 3. 本地预览

```bash
cd docs
gitbook serve
```

访问 http://localhost:4000

#### 4. 构建静态文件

```bash
cd docs
gitbook build
```

生成的静态文件在 `_book` 目录。

### 方式三：自托管部署

**适合：内网部署、完全控制**

#### 1. 构建静态文件

```bash
cd docs
gitbook build
```

#### 2. 部署到服务器

将 `_book` 目录部署到任何静态服务器：

**Nginx 配置示例：**

```nginx
server {
    listen 80;
    server_name docs.yourcompany.com;

    root /var/www/mac-arco-components/docs/_book;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Apache 配置示例：**

```apache
<VirtualHost *:80>
    ServerName docs.yourcompany.com
    DocumentRoot /var/www/mac-arco-components/docs/_book

    <Directory /var/www/mac-arco-components/docs/_book>
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

#### 3. CI/CD 自动部署

**GitHub Actions 示例：**

```yaml
name: Deploy GitBook

on:
  push:
    branches: [main]
    paths:
      - 'docs/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Install GitBook CLI
        run: npm install -g gitbook-cli

      - name: Build
        run: |
          cd docs
          gitbook install
          gitbook build

      - name: Deploy to Server
        uses: appleboy/scp-action@master
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SERVER_KEY }}
          source: "docs/_book/*"
          target: "/var/www/docs"
```

## 📝 维护文档

### 添加新组件文档

1. 在 `docs/components/` 下创建新的 `.md` 文件
2. 在 `docs/SUMMARY.md` 中添加链接：

```markdown
## 组件

* [MTable - 可编辑表格](components/MTable.md)
* [新组件名称](components/NewComponent.md)  👈 添加这一行
```

### 修改文档

直接编辑对应的 `.md` 文件，提交后自动生效。

### 调整目录结构

修改 `docs/SUMMARY.md` 文件即可。

## 🎨 自定义样式

在 `docs` 目录下创建 `book.json`：

```json
{
  "title": "Mac-Arco-Components",
  "description": "基于 Arco Design 的业务组件库",
  "language": "zh-hans",
  "author": "Your Team",
  "links": {
    "sidebar": {
      "组件库 GitHub": "https://github.com/yourcompany/mac-arco-components"
    }
  },
  "plugins": [
    "github",
    "search-plus",
    "back-to-top-button",
    "expandable-chapters"
  ],
  "pluginsConfig": {
    "github": {
      "url": "https://github.com/yourcompany/mac-arco-components"
    }
  }
}
```

## 🔧 常用插件

安装插件：

```bash
cd docs

# 搜索增强
gitbook install search-plus

# 返回顶部按钮
gitbook install back-to-top-button

# 可折叠章节
gitbook install expandable-chapters

# 代码高亮
gitbook install prism

# GitHub 链接
gitbook install github
```

## ⚠️ 注意事项

1. **SUMMARY.md 是核心**：GitBook 根据这个文件生成目录
2. **相对路径**：文档中的链接使用相对路径
3. **图片资源**：放在 `docs/assets/` 目录下
4. **Markdown 语法**：使用 GitHub Flavored Markdown
5. **避免中文路径**：文件名和路径使用英文

## 📚 参考资源

- [GitBook 官方文档](https://docs.gitbook.com/)
- [GitBook CLI 文档](https://github.com/GitbookIO/gitbook-cli)
- [Markdown 语法指南](https://www.markdownguide.org/)

## 🤝 贡献文档

欢迎提交 PR 改进文档：

1. Fork 仓库
2. 修改 `docs/` 目录下的文件
3. 提交 Pull Request
4. 等待审核

## 🆘 获取帮助

如有问题，请：

1. 查看 [常见问题](faq.md)
2. 搜索现有 Issues
3. 创建新 Issue
