import { FormProProps } from "../FormPro";

export interface FilterFormProps extends FormProProps {
  className?: string;
  style?: React.CSSProperties;
  foldRow?: number; //foldRow折叠行，默认为1, 假值为不折叠
  searchText?: string;
  clearText?: string;
  collapse?: boolean;
  onSearch?: (values: any) => void;
  onClear?: (values: any) => void;
  onCollapse?: (collapse: boolean) => void;
}
