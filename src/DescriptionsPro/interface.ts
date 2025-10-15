import { DescriptionsProps, Typography } from "antd";
import { DescriptionsItemProps } from "antd/es/descriptions/Item";

type RelativeParams = [value: any, data: any];
type ParagraphPropsType = React.ComponentProps<typeof Typography.Paragraph>;

export interface DescriptionsProProps extends DescriptionsProps {
  className?: string;
  style?: React.CSSProperties;
  data?: any;
  config: DescriptionsProItem[];
  emptyColumnValue?: string;
  labelWidth?: React.CSSProperties["width"];
}
export interface DescriptionsProItem
  extends Omit<DescriptionsItemProps, "children"> {
  className?: string;
  style?: React.CSSProperties;
  name?: string;
  hide?: boolean | ((...args: RelativeParams) => boolean);
  title?: React.ReactNode | ((data: any) => React.ReactNode);
  date?: boolean | string;
  ellipsis?: ParagraphPropsType["ellipsis"];
  type?: "custom" | "file";
  children?: React.ReactNode | ((...args: RelativeParams) => React.ReactNode);
  render?: (...args: RelativeParams) => React.ReactNode;
  format?: (...args: RelativeParams) => string;
}
