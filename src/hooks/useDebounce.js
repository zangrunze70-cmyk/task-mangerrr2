import { useState, useEffect } from "react";

/**
 * 防抖 Hook，延迟更新值
 * @param {any} value - 原始值
 * @param {number} delay - 延迟毫秒数
 * @returns {any} 防抖后的值
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
