import { useEffect, useState } from "react";

export function useData(
  request: (() => Promise<any[]>) | undefined,
  data: any[] | undefined,
) {
  const [value, setValue] = useState<any>([]);
  useEffect(() => {
    if (typeof request === "function") {
      request().then?.((res) => {
        const arr = Array.isArray(res) ? res : [];
        setValue(arr);
      });
    }
  }, []);

  useEffect(() => {
    if (Array.isArray(data)) {
      setValue(data);
    }
  }, [data]);

  return [value, setValue];
}
