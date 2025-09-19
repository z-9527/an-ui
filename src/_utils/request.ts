import { message } from "antd";
import axios, { AxiosResponse } from "axios";

function showError(content: string) {
  return message.open({
    type: "error",
    content: content || "网络异常",
  });
}
function showSuccess(content: boolean | string) {
  const str = typeof content === "string" && content;
  return message.open({
    type: "success",
    content: str || "成功",
  });
}

function httpErrorStatusHandle(response: AxiosResponse) {
  const {
    config: { notifyError },
    status,
    statusText,
    data,
  } = response;
  const result = {
    success: status === 200,
    message: statusText,
    status,
    ...data,
  };
  if (result.success === false && notifyError) {
    showError(typeof notifyError === "boolean" ? result.message : notifyError);
  }
  return result;
}

const instance = axios.create({
  getAllData: false,
  notifySuccess: false,
  notifyError: true,
});

// 添加请求拦截器
instance.interceptors.request.use(
  function (config) {
    // 在发送请求之前做些什么
    return config;
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
  },
);

// 添加响应拦截器
instance.interceptors.response.use(
  function (response) {
    // 对响应数据做点什么
    const { data, config } = response;
    if (data.success === false) {
      httpErrorStatusHandle(response);
      return Promise.reject(data);
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    config.notifySuccess && showSuccess(config.notifySuccess);
    return config.getAllData ? data : data.data;
  },
  function (error) {
    // 对响应错误做点什么
    const { response } = error;
    const result = httpErrorStatusHandle(response);
    return Promise.reject(result);
  },
);

export default instance;
