/**
 * @description 远程搜索 Select 组件（受控模式），基于 MSelect 封装
 *
 * 核心设计：组件只负责 UI 渲染和交互逻辑，不包含业务逻辑（如 HTTP 请求）
 *
 * 数据流：外部数据源 → MRemoteSelect（UI 交互） → MSelect（fieldNames 映射） → Arco Select（渲染）
 *
 * 核心功能：
 * - remoteSearch=true：输入关键字防抖触发 onSearch 回调
 * - remoteSearch=false：走本地 filterOption 过滤
 * - onLoadMore：滚动到底部触发加载更多回调
 * - renderLabel：自定义选项显示文本
 */
import { useMemoizedFn } from 'ahooks';
import { debounce } from 'lodash';
import { memo, useCallback, useMemo } from 'react';
import MSelect from '../MSelect/MSelect';
import { MRemoteSelectProps } from './interface.d';

const MRemoteSelect = ({
  options = [],
  loading = false,
  onSearch,
  onLoadMore,
  hasMore = false,
  debounceWait = 500,
  renderLabel,
  remoteSearch = true,
  fieldNames,
  onPopupScroll,
  ...rest
}: MRemoteSelectProps) => {
  // 防抖搜索
  const debouncedSearch = useCallback(
    debounce((keyword: string) => {
      onSearch?.(keyword);
    }, debounceWait),
    [onSearch, debounceWait],
  );

  // 滚动加载更多
  const handlePopupScroll = useMemoizedFn((element: Element) => {
    if (!hasMore || loading) return;
    const { scrollTop, scrollHeight, clientHeight } = element;
    if (scrollHeight - scrollTop - clientHeight < 50) {
      onLoadMore?.();
    }
    onPopupScroll?.(element);
  });

  // renderLabel 处理：自定义下拉项显示文本，覆盖 label 字段
  const processedOptions = useMemo(() => {
    if (!renderLabel) return options;
    const labelField = fieldNames?.label ?? 'label';
    return options.map((item) => ({
      ...item,
      [labelField]: renderLabel(item),
    }));
  }, [options, renderLabel, fieldNames]);

  // remoteSearch=true：强制关闭本地过滤，由远程请求负责筛选
  // remoteSearch=false：走外部传入的 filterOption，未传则默认按渲染文本模糊匹配
  const defaultFilterOption = (inputValue: string, option: any) =>
    option.props.children?.toLowerCase().includes(inputValue.toLowerCase());
  const filterOption = remoteSearch
    ? false
    : rest.filterOption ?? defaultFilterOption;

  return (
    <MSelect
      loading={loading}
      showSearch={{
        retainInputValue: false,
        retainInputValueWhileSelect: !remoteSearch,
      }}
      {...rest}
      fieldNames={fieldNames}
      options={processedOptions}
      onSearch={remoteSearch ? debouncedSearch : undefined}
      onPopupScroll={onLoadMore ? handlePopupScroll : onPopupScroll}
      filterOption={filterOption}
    />
  );
};

export default memo(MRemoteSelect);
