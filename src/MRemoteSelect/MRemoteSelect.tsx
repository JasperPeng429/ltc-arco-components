/**
 * @description 远程搜索 Select 组件，基于 MSelect 封装
 *
 * 数据流：MRemoteSelect（远程数据、搜索、分页） → MSelect（fieldNames 映射） → Arco Select（渲染）
 *
 * 核心功能：
 * - 下拉框打开时自动发起首次请求
 * - remoteSearch=true：输入关键字防抖触发远程搜索
 * - remoteSearch=false：一次加载全部数据，走本地 filterOption 过滤
 * - pagination：滚动到底部自动加载下一页
 * - cacheKey：基于 useRequest 的 cacheKey 实现请求缓存
 */
import { useMemoizedFn, useRequest } from 'ahooks';
import { debounce } from 'lodash';
import { memo, useCallback, useMemo, useRef, useState } from 'react';
import MSelect from '../MSelect/MSelect';
import { MRemoteSelectProps } from './interface.d';

const DEFAULT_PAGE_SIZE = 50;

const MRemoteSelect = ({
  request: requestFn,
  remoteSearch = true,
  pagination = false,
  cacheKey,
  debounceWait = 500,
  fieldNames,
  renderLabel,
  ...rest
}: MRemoteSelectProps) => {
  const pageSize =
    typeof pagination === 'object'
      ? pagination.pageSize ?? DEFAULT_PAGE_SIZE
      : DEFAULT_PAGE_SIZE;
  const initialPage =
    typeof pagination === 'object' ? pagination.initialPage ?? 1 : 1;

  // 分页模式下需要累加 options，非分页模式直接用 useRequest 的 data
  const [paginatedOptions, setPaginatedOptions] = useState<
    Record<string, any>[]
  >([]);
  const pageRef = useRef(initialPage);
  const searchKeywordRef = useRef('');
  const hasMoreRef = useRef(true);

  // remoteSearch=true：强制关闭本地过滤，由远程请求负责筛选
  // remoteSearch=false：走外部传入的 filterOption，未传则默认按渲染文本模糊匹配
  const defaultFilterOption = (inputValue: string, option: any) =>
    option.props.children?.toLowerCase().includes(inputValue.toLowerCase());
  const filterOption = remoteSearch
    ? false
    : rest.filterOption ?? defaultFilterOption;

  /** 调用外部传入的 request 方法获取数据 */
  const fetchOptions = useMemoizedFn(async (keyword: string, page: number) => {
    return requestFn({ keyword, page, pageSize });
  });

  const {
    data = [],
    loading,
    run,
  } = useRequest(fetchOptions, {
    manual: true,
    cacheKey,
    onSuccess: (result, [, page]) => {
      if (!pagination) return;
      // 分页模式：首页替换，后续页追加
      if (page === initialPage) {
        setPaginatedOptions(result);
      } else {
        setPaginatedOptions((prev) => [...prev, ...result]);
      }
      hasMoreRef.current = result.length >= pageSize;
    },
  });

  /** 格式化选项值 */
  const options = useMemo(() => {
    const rawOptions = pagination ? paginatedOptions : data || [];
    const labelField = fieldNames?.label ?? 'label';
    return renderLabel
      ? rawOptions.map((item) => ({
          ...item,
          [labelField]: renderLabel(item),
        }))
      : rawOptions;
  }, [paginatedOptions, data]);

  /** 防抖搜索：仅对搜索输入做防抖，不影响初始加载 */
  const debouncedRun = useCallback(
    debounce((keyword: string) => {
      run(keyword, initialPage);
    }, debounceWait),
    [run, debounceWait],
  );

  /** 下拉框展开/收起：展开时加载数据，收起时清空搜索关键字恢复全量 */
  const handleVisibleChange = useMemoizedFn((visible: boolean) => {
    if (visible) {
      if (options.length === 0) {
        pageRef.current = initialPage;
        run('', initialPage);
      }
    } else if (remoteSearch && searchKeywordRef.current) {
      searchKeywordRef.current = '';
      pageRef.current = initialPage;
      run('', initialPage);
    }
    rest.onVisibleChange?.(visible);
  });

  /** 远程搜索：重置分页，防抖请求 */
  const handleSearch = useMemoizedFn((keyword: string) => {
    searchKeywordRef.current = keyword;
    pageRef.current = initialPage;
    if (pagination) setPaginatedOptions([]);
    debouncedRun(keyword);
  });

  /** 滚动分页：距底部 50px 内触发加载下一页 */
  const handlePopupScroll = useMemoizedFn((element: Element) => {
    if (!pagination || !hasMoreRef.current || loading) return;
    const { scrollTop, scrollHeight, clientHeight } = element;
    if (scrollHeight - scrollTop - clientHeight < 50) {
      pageRef.current += 1;
      run(searchKeywordRef.current, pageRef.current);
    }
    rest.onPopupScroll?.(element);
  });

  return (
    <MSelect
      loading={loading}
      showSearch={{
        retainInputValue: false,
        retainInputValueWhileSelect: !remoteSearch,
      }}
      {...rest}
      fieldNames={fieldNames}
      options={options}
      filterOption={filterOption}
      onVisibleChange={handleVisibleChange}
      onSearch={remoteSearch ? handleSearch : rest.onSearch}
      onPopupScroll={pagination ? handlePopupScroll : rest.onPopupScroll}
    />
  );
};

export default memo(MRemoteSelect);
