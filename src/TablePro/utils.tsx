import { theme, GlobalToken } from "antd";

export function arrayMove<T>(array: T[], from: number, to: number): T[] {
  const newArray = array.slice();
  newArray.splice(
    to < 0 ? newArray.length + to : to,
    0,
    newArray.splice(from, 1)[0]
  );

  return newArray;
}

export function useToken(key: keyof GlobalToken = "colorPrimary") {
  const { token } = theme.useToken();
  return token[key];
}
