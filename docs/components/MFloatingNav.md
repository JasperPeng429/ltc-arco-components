# MFloatingNav - 悬浮导航球

可拖拽、贴边吸附的悬浮快捷导航组件。

## 特性

- ✅ **可拖拽**：支持鼠标拖拽移动位置
- ✅ **贴边吸附**：拖动到边缘自动吸附
- ✅ **位置记忆**：刷新页面保持位置不变
- ✅ **轨道展开**：点击展开子按钮，呈扇形排列
- ✅ **自定义样式**：支持自定义主按钮和子按钮样式
- ✅ **响应式**：移动端自动隐藏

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

## 自定义主按钮

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  icon={<IconMenu />}
  mainButtonSize={56}
  buttonStyle={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  }}
/>
```

## 自定义存储 Key

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  storageKey="my_app_floating_nav"  // 不同页面使用不同 key
/>
```

## 自定义初始位置

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  defaultPosition={{ x: 100, y: 100 }}  // 距离左上角的位置
/>
```

## 禁用拖拽

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  draggable={false}  // 固定位置，不可拖动
/>
```

## 点击回调

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  onItemClick={(item) => {
    console.log('点击了:', item.name);
    // 可以添加埋点、权限检查等逻辑
    window.open(item.url, '_blank');
  }}
/>
```

## Props API

| 属性            | 类型                       | 默认值                    | 说明                       |
| --------------- | -------------------------- | ------------------------- | -------------------------- |
| items           | `NavItem[]`                | **必填**                  | 导航项列表                 |
| storageKey      | `string`                   | `'floating_nav_position'` | localStorage 存储 key      |
| defaultPosition | `{ x: number; y: number }` | 右下角                    | 初始位置                   |
| draggable       | `boolean`                  | `true`                    | 是否启用拖拽               |
| orbitRadius     | `number`                   | `80`                      | 轨道半径                   |
| mainButtonSize  | `number`                   | `64`                      | 主按钮尺寸                 |
| icon            | `ReactNode`                | `IconApps`                | 主按钮图标                 |
| satelliteSpread | `number`                   | `60`                      | 子按钮展开扇形角度（单侧） |
| dockThreshold   | `number`                   | `40`                      | 贴边阈值                   |
| dockOffset      | `number`                   | `20`                      | 贴边恢复距离               |
| dragThreshold   | `number`                   | `5`                       | 拖拽阈值                   |
| tooltipContent  | `string \| ReactNode`      | `"快捷切换应用"`          | Tooltip 文案               |
| buttonClassName | `string`                   | -                         | 自定义主按钮类名           |
| buttonStyle     | `CSSProperties`            | -                         | 自定义主按钮样式           |
| className       | `string`                   | -                         | 自定义容器类名             |
| style           | `CSSProperties`            | -                         | 自定义容器样式             |
| onItemClick     | `(item: NavItem) => void`  | -                         | 点击子按钮回调             |
| hideOnMobile    | `boolean`                  | `true`                    | 移动端是否隐藏             |

### NavItem

| 属性 | 类型     | 默认值   | 说明          |
| ---- | -------- | -------- | ------------- |
| key  | `string` | **必填** | 唯一标识      |
| name | `string` | **必填** | 显示名称      |
| logo | `string` | **必填** | Logo 图片地址 |
| url  | `string` | **必填** | 跳转链接      |
| size | `number` | `48`     | 子按钮尺寸    |

## 使用场景

### 1. 多系统快速切换

在企业内部，用户经常需要在多个系统间切换：

```tsx
const SYSTEMS = [
  { key: 'crm', name: 'CRM系统', logo: '/logos/crm.png', url: '/crm' },
  { key: 'oa', name: 'OA系统', logo: '/logos/oa.png', url: '/oa' },
  { key: 'bi', name: 'BI系统', logo: '/logos/bi.png', url: '/bi' },
  { key: 'erp', name: 'ERP系统', logo: '/logos/erp.png', url: '/erp' },
];

<MFloatingNav items={SYSTEMS} />
```

### 2. 快捷工具入口

```tsx
const TOOLS = [
  { key: 'help', name: '帮助中心', logo: '/icons/help.png', url: '/help' },
  { key: 'feedback', name: '意见反馈', logo: '/icons/feedback.png', url: '/feedback' },
  { key: 'settings', name: '系统设置', logo: '/icons/settings.png', url: '/settings' },
];

<MFloatingNav
  items={TOOLS}
  mainButtonSize={48}
  orbitRadius={70}
/>
```

### 3. 自定义跳转逻辑

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  onItemClick={(item) => {
    // 检查权限
    if (!hasPermission(item.key)) {
      Message.warning('您没有访问权限');
      return;
    }

    // 埋点
    track('nav_click', { system: item.key });

    // 跳转
    window.open(item.url, '_blank');
  }}
/>
```

## 工作原理

1. **拖拽**：监听 mousedown/mousemove/mouseup 事件
2. **贴边吸附**：距离边缘小于阈值时自动吸附
3. **位置记忆**：位置保存到 localStorage
4. **轨道展开**：子按钮沿圆形轨道呈扇形排列

## 注意事项

- 确保提供的 logo 图片地址可访问
- 移动端默认隐藏（`hideOnMobile={true}`）
- 拖拽时会阻止页面滚动
- 使用 `position: fixed` 定位，注意层级问题

## 自定义样式示例

### 渐变色主按钮

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  buttonStyle={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
  }}
/>
```

### 自定义图标

```tsx
import { IconMenu } from '@arco-design/web-react/icon';

<MFloatingNav
  items={NAV_ITEMS}
  icon={<IconMenu style={{ fontSize: 24 }} />}
/>
```

### 调整轨道大小

```tsx
<MFloatingNav
  items={NAV_ITEMS}
  orbitRadius={100}        // 扩大轨道半径
  satelliteSpread={90}     // 扩大展开角度
/>
```
