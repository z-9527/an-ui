import "axios";

declare module "axios" {
  export interface AxiosRequestConfig {
    notifyError?: boolean | string;
    notifySuccess?: boolean | string;
    getAllData?: boolean;
  }
}
