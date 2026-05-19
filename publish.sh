#!/bin/bash

# mac-arco-components 发布脚本
# 使用方法：./publish.sh [patch|minor|major|prerelease]

set -e

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 获取版本类型参数
VERSION_TYPE=${1:-patch}

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  mac-arco-components 发布脚本${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# 1. 检查是否有未提交的更改
echo -e "${YELLOW}[1/8] 检查 git 状态...${NC}"
if [[ -n $(git status -s) ]]; then
  echo -e "${RED}错误：存在未提交的更改，请先提交或暂存${NC}"
  git status -s
  exit 1
fi
echo -e "${GREEN}✓ Git 状态干净${NC}"
echo ""

# 2. 拉取最新代码
echo -e "${YELLOW}[2/8] 拉取最新代码...${NC}"
git pull origin master || {
  echo -e "${RED}错误：拉取代码失败${NC}"
  exit 1
}
echo -e "${GREEN}✓ 代码已更新${NC}"
echo ""

# 3. 安装依赖
echo -e "${YELLOW}[3/8] 安装依赖...${NC}"
npm install || {
  echo -e "${RED}错误：安装依赖失败${NC}"
  exit 1
}
echo -e "${GREEN}✓ 依赖已安装${NC}"
echo ""

# 4. 运行构建
echo -e "${YELLOW}[4/8] 构建项目...${NC}"
npm run build || {
  echo -e "${RED}错误：构建失败${NC}"
  exit 1
}
echo -e "${GREEN}✓ 构建成功${NC}"
echo ""

# 5. 更新版本号
echo -e "${YELLOW}[5/8] 更新版本号 (${VERSION_TYPE})...${NC}"
OLD_VERSION=$(node -p "require('./package.json').version")
npm version $VERSION_TYPE --no-git-tag-version || {
  echo -e "${RED}错误：更新版本号失败${NC}"
  exit 1
}
NEW_VERSION=$(node -p "require('./package.json').version")
echo -e "${GREEN}✓ 版本号已更新：${OLD_VERSION} -> ${NEW_VERSION}${NC}"
echo ""

# 6. 提交版本更新
echo -e "${YELLOW}[6/8] 提交版本更新...${NC}"
git add package.json
git commit -m "chore: release v${NEW_VERSION}" || {
  echo -e "${RED}错误：提交失败${NC}"
  exit 1
}
git tag "v${NEW_VERSION}"
echo -e "${GREEN}✓ 已创建提交和标签${NC}"
echo ""

# 7. 推送到远程
echo -e "${YELLOW}[7/8] 推送到远程仓库...${NC}"
read -p "是否推送到远程仓库？(y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
  git push origin master || {
    echo -e "${RED}错误：推送失败${NC}"
    exit 1
  }
  git push origin "v${NEW_VERSION}" || {
    echo -e "${RED}错误：推送标签失败${NC}"
    exit 1
  }
  echo -e "${GREEN}✓ 已推送到远程${NC}"
else
  echo -e "${YELLOW}⚠ 跳过推送，请手动执行：${NC}"
  echo "  git push origin master"
  echo "  git push origin v${NEW_VERSION}"
fi
echo ""

# 8. 发布到 npm
echo -e "${YELLOW}[8/8] 发布到 npm...${NC}"
read -p "是否发布到 npm？(y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
  # 检查是否已登录
  npm whoami --registry=$(node -p "require('./package.json').publishConfig.registry") &>/dev/null || {
    echo -e "${YELLOW}需要先登录 npm...${NC}"
    npm login --registry=$(node -p "require('./package.json').publishConfig.registry")
  }

  npm publish || {
    echo -e "${RED}错误：发布失败${NC}"
    exit 1
  }
  echo -e "${GREEN}✓ 发布成功${NC}"
else
  echo -e "${YELLOW}⚠ 跳过发布，请手动执行：${NC}"
  echo "  npm publish"
fi
echo ""

# 完成
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  发布完成！${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "版本：${GREEN}v${NEW_VERSION}${NC}"
echo -e "包名：${GREEN}$(node -p "require('./package.json').name")${NC}"
echo ""
echo "下一步："
echo "  1. 更新 CHANGELOG.md"
echo "  2. 在项目中测试新版本"
echo "  3. 通知团队成员更新"
echo ""
