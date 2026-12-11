"use client";

import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/context/ToastContext";

/** Loads admin data and reloads it on demand or when deps change. */
export default function useAdminData(loader, deps = []) {
  const toast = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(() => {
    setLoading(true);
    return loader().then(setData).catch((err) => toast(err.message)).finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => { reload(); }, [reload]);
  return { data, loading, reload };
}

/** Runs an admin action with a toast, then reloads. */
export function useAction(reload) {
  const toast = useToast();
  return async (fn, success) => {
    try {
      await fn();
      if (success) toast(success);
      await reload();
    } catch (err) {
      toast(err.message);
    }
  };
}
