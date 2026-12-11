"use client";

import { ToastProvider } from "./ToastContext";
import { AppProvider } from "./AppContext";
import { RealtimeProvider } from "./RealtimeContext";

export default function Providers({ children }) {
  return (
    <ToastProvider>
      <AppProvider>
        <RealtimeProvider>{children}</RealtimeProvider>
      </AppProvider>
    </ToastProvider>
  );
}
