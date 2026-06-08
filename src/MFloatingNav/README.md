# MFloatingNav 悬浮导航球

可拖拽、可贴边吸附的悬浮快捷导航组件，支持卫星式子按钮展开，方向自适应视口位置。

## 特性

- 拖拽移动：支持拖动到视口任意位置
- 贴边吸附：拖到边缘自动半隐藏，点击恢复
- 方向自适应：子按钮展开方向根据主按钮位置动态计算，始终朝向视口中心
- 位置持久化：通过 localStorage 记忆位置，刷新不丢失
- 移动端隐藏：自动检测移动端 UA，默认不渲染
- 零 CSS 文件：基于 styled-components，无需额外引入样式文件

## 安装

```bash
npm install @mac-arco-components/core
# 或
yarn add @mac-arco-components/core
```

前置依赖（peerDependencies）：

- `@arco-design/web-react` >= 2.0.0
- `react` >= 17.0.0
- `react-dom` >= 17.0.0

## 基础用法

```tsx
import { MFloatingNav } from '@mac-arco-components/core';

const NAV_ITEMS = [
  {
    key: 'crm',
    name: 'CRM',
    logo: '/assets/crm-logo.png',
    url: 'https://crm.example.com',
  },
  {
    key: 'bpms',
    name: 'BPMS',
    logo: '/assets/bpms-logo.png',
    url: 'https://bpms.example.com',
  },
];

function App() {
  return (
    <div>
      {/* 你的页面内容 */}
      <MFloatingNav items={NAV_ITEMS} />
    </div>
  );
}
```

## 自定义配置示例

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  storageKey="my_app_nav_position"
  defaultPosition={{ x: 100, y: 300 }}
  mainButtonSize={56}
  orbitRadius={90}
  satelliteSpread={80}
  tooltipContent="切换系统"
  draggable={true}
  onItemClick={(item) => {
    // 自定义点击行为，比如同窗口跳转
    window.location.href = item.url;
  }}
/>
```

## API

### MFloatingNavProps

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| items | `NavItem[]` | — | 导航项列表（必传） |
| storageKey | `string` | `'floating_nav_position'` | localStorage 存储 key |
| defaultPosition | `{ x: number; y: number }` | 右下角 | 初始位置 |
| draggable | `boolean` | `true` | 是否启用拖拽 |
| orbitRadius | `number` | `80` | 子按钮展开轨道半径（px） |
| mainButtonSize | `number` | `64` | 主按钮尺寸（px） |
| icon | `React.ReactNode` | `<IconApps />` | 主按钮图标 |
| satelliteSpread | `number` | `60` | 子按钮展开扇形角度（度） |
| dockThreshold | `number` | `40` | 贴边触发阈值（px） |
| dockOffset | `number` | `20` | 贴边恢复后距边缘的距离（px） |
| dragThreshold | `number` | `5` | 拖拽判定阈值，区分点击与拖动（px） |
| tooltipContent | `string \| React.ReactNode` | `'快捷切换应用'` | 主按钮 Tooltip 内容 |
| buttonClassName | `string` | — | 主按钮自定义类名 |
| buttonStyle | `React.CSSProperties` | — | 主按钮自定义样式 |
| className | `string` | — | 容器自定义类名 |
| style | `React.CSSProperties` | — | 容器自定义样式 |
| onItemClick | `(item: NavItem) => void` | `window.open(url, '_blank')` | 点击子按钮回调 |
| hideOnMobile | `boolean` | `true` | 移动端是否隐藏 |

### NavItem

| 属性 | 类型 | 必填 | 说明 |
|------|------|------|------|
| key | `string` | 是 | 唯一标识 |
| name | `string` | 是 | 显示名称（无 logo 时显示首字符） |
| logo | `string` | 是 | Logo 图片 URL |
| url | `string` | 是 | 跳转地址 |
| size | `number` | 否 | 子按钮尺寸，默认 52px |

## 交互说明

### 拖拽

按住主按钮拖动即可移动位置。移动距离超过 `dragThreshold`（默认 5px）才视为拖拽，避免误触。

### 贴边吸附

拖到距离左/右边缘小于 `dockThreshold`（默认 40px）时松手，按钮会自动贴边半隐藏并降低透明度。

### 点击恢复

贴边状态下点击主按钮，按钮恢复到边缘附近（距离为 `dockOffset`）并展开子菜单。

### 子按钮方向

子按钮展开方向根据主按钮在视口中的位置动态计算，始终朝向视口中心区域展开，避免飞出可视区域。

### 位置持久化

位置信息（坐标 + 贴边状态）通过 localStorage 存储，key 为 `storageKey` 属性值。页面刷新后自动恢复位置。

## 注意事项

- 组件使用 `position: fixed` + `z-index: 99999`，确保不被其他高层级元素遮挡
- 组件依赖 `styled-components`（已包含在库的 dependencies 中，无需额外安装）
- 组件依赖 `@arco-design/web-react` 的 `Tooltip` 和 `IconApps`
- 窗口 resize 时会自动约束位置，防止按钮超出视口
