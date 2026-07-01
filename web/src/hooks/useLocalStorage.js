import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  // Listen for changes from other components/tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key) {
        try {
          const newValue = e.newValue ? JSON.parse(e.newValue) : initialValue;
          setStoredValue(newValue);
        } catch (error) {
          console.log(error);
        }
      }
    };

    // Listen for native storage events (cross-tab)
    window.addEventListener('storage', handleStorageChange);

    // Listen for custom same-tab events
    const handleCustomEvent = (e) => {
      if (e.detail && e.detail.key === key) {
        setStoredValue(e.detail.value);
      }
    };
    window.addEventListener('vgs-storage-update', handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('vgs-storage-update', handleCustomEvent);
    };
  }, [key]);

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
        // Dispatch custom event so other components on the same page re-render
        window.dispatchEvent(new CustomEvent('vgs-storage-update', {
          detail: { key, value: valueToStore }
        }));
      }
    } catch (error) {
      if (error && (error.name === 'QuotaExceededError' || error.code === 22)) {
        alert('⚠️ Lỗi lưu dữ liệu: Nội dung hoặc ảnh quá lớn vượt quá giới hạn 5MB của trình duyệt.\n\nHãy thử:\n• Dùng URL ảnh thay vì tải ảnh trực tiếp từ máy\n• Giảm số lượng ảnh trong bài viết');
      }
      console.error('localStorage error:', error);
    }
  };

  return [storedValue, setValue];
}
