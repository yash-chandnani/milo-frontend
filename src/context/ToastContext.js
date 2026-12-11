"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import Toast from "@/components/layout/Toast";

const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [text, setText] = useState("");
  const [show, setShow] = useState(false);
  const timer = useRef(null);

  const toast = useCallback((message) => {
    setText(message);
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 3600);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <Toast text={text} show={show} />
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
