import {
  Space,
  Tag,
  Tooltip,
} from '@arco-design/web-react';
import { isEmpty } from 'lodash';
import { TextOneLine, TextTwoLine, TooltipNotes, TextLong } from './styles';

/**
 * 移除 HTML 标签，保留 <br> 标签
 */
export const removeHtmlWrap = (str: string) => {
  if (isEmpty(str)) return;
  const result = str.replace(/<(?!br\s*\/?>)[^>]+>/gi, '');
  return result;
};


/**
 * @description: 渲染聚合文本
 * @param {string} mainValue 主值
 * @param {string} subText 副值前缀
 * @param {string} subValue 副值
 * @return {*}
 */
export const renderAggregationTextData = ({
  mainValue,
  subText,
  subValue,
}: {
  mainValue: string;
  subText: string;
  subValue: string;
}) => {
  if (isEmpty(mainValue)) {
    return <span style={{ color: '#999' }}>--</span>;
  } else {
    return (
      <Space direction="vertical" size={4}>
        {renderLimitTextData({
          value: mainValue,
          oneLine: true,
          fontBold: true,
        })}
        <span style={{ color: '#999', fontSize: 12 }}>{`${subText}: ${
          subValue ?? '--'
        }`}</span>
      </Space>
    );
  }
};

/**
 * @description: 渲染省略文本-默认单行显示
 * @param {string} value
 * @param {boolean} oneLine 是否单行显示，默认两行
 * @param {boolean} fontBold 是否加粗
 * @param {any} getPopupContainer 获取 Tooltip 的容器
 */
export const renderLimitTextData = ({
  value,
  oneLine,
  fontBold,
  getPopupContainer,
}: {
  value: string;
  oneLine?: boolean;
  fontBold?: boolean;
  getPopupContainer?: () => HTMLElement;
}) => {
  if (isEmpty(value)) {
    return <span style={{ color: '#999' }}>--</span>;
  } else {
    const TextWrapper = oneLine ? TextOneLine : TextTwoLine;
    return (
      <Tooltip
        getPopupContainer={
          getPopupContainer ?? (() => document.body)
        }
        content={value}
      >
        <TextWrapper
          style={{
            fontWeight: fontBold ? 500 : 'normal',
          }}
        >
          {value}
        </TextWrapper>
      </Tooltip>
    );
  }
};

/**
 * @description: 渲染表格富文本
 * @param {string} value
 * @return {*}
 */
export const renderFullTextData = ({
  value,
  getPopupContainer,
}: {
  value: string;
  getPopupContainer?: () => HTMLElement;
}) => {
  if (isEmpty(value) || value === '<p></p>' || value === '<p><br></p>') {
    return <span style={{ color: '#999' }}>--</span>;
  } else {
    return (
      <Tooltip
        getPopupContainer={
          getPopupContainer ?? (() => document.body)
        }
        content={
          <TooltipNotes
            dangerouslySetInnerHTML={{
              __html: value,
            }}
          />
        }
        style={{ maxHeight: '54vw' }}
      >
        {removeHtmlWrap(value) ? (
          <TextLong
            dangerouslySetInnerHTML={{
              __html: removeHtmlWrap(value),
            }}
          />
        ) : (
          <span style={{ color: '#999', fontSize: 12 }}>(图片)</span>
        )}
      </Tooltip>
    );
  }
};



/**
 * @description: 渲染标签数据 V2
 * @param {string} values
 * @return {*}
 */
export const renderTagsData = ({
  values,
  tagColor,
  limit = 1,
  maxWidth,
  getPopupContainer,
}: {
  values: string[];
  tagColor?: string;
  limit?: number;
  maxWidth?: string;
  getPopupContainer?: () => HTMLElement;
}) => {
  values = (values || []).filter((item) => !isEmpty(item));
  if (isEmpty(values)) {
    return <span style={{ color: '#999' }}>--</span>;
  } else {
    return values.length > limit ? (
      <Tooltip
        getPopupContainer={
          getPopupContainer ?? (() => document.body)
        }
        content={
          <Space size={3} direction="vertical">
            {values.map((item, index) => {
              return (
                <Tag color={tagColor ?? 'blue'} key={index}>
                  {item}
                </Tag>
              );
            })}
          </Space>
        }
      >
        <Space size={3}>
          {values.slice(0, limit).map((item, index) => {
            return (
              <Tag
                color={tagColor ?? 'blue'}
                key={index}
                style={{ maxWidth: maxWidth }}
              >
                {item}
              </Tag>
            );
          })}
          <Tag color={tagColor ?? 'blue'}>+{values.length - limit}</Tag>
        </Space>
      </Tooltip>
    ) : (
      <Space size={3}>
        {values.map((item, index) => {
          return (
            <Tag
              color={tagColor ?? 'blue'}
              key={index}
              style={{ maxWidth: maxWidth }}
            >
              {item}
            </Tag>
          );
        })}
      </Space>
    );
  }
};
