import { DrawerProps } from "antd";

export interface DrawerProProps extends Omit<DrawerProps, "footer"> {
  cancelText?: string;
  okText?: string;
  footer?:
    | ((originNode: React.ReactNode) => React.ReactNode)
    | React.ReactNode
    | null;
  trigger?: React.ReactElement;
  onOk?: () => Promise<boolean> | unknown;
  onOpenChange?: (open: boolean) => void;
}
