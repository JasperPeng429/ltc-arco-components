# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-05-18

### Added

- **MSelect**: 增强版 Select 组件
  - 支持 `fieldNames` 自定义字段映射（对齐 AntD API）
  - 支持 `labelInValue` 模式
  - 完全兼容 Arco Design Select 的所有原生 Props

- **MRemoteSelect**: 远程搜索 Select 组件（受控模式）
  - 受控组件设计，数据由外部管理
  - 支持远程搜索（防抖）
  - 支持滚动加载更多
  - 支持自定义 label 渲染
  - 支持本地过滤模式

### Design Philosophy

- 组件只负责 UI 渲染和交互逻辑，不包含业务逻辑（如 HTTP 请求）
- 受控组件设计，提高灵活性和可测试性
- 完全兼容 Arco Design 生态
