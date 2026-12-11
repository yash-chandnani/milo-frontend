"use client";

import { forwardRef, useState } from "react";
import Icon from "@/components/ui/Icon";

/** Labelled input with a leading icon. type="password" adds a show/hide toggle. */
const IconInput = forwardRef(function IconInput({ label, icon, action, type = "text", className = "", ...rest }, ref) {
  const [show, setShow] = useState(false);
  const isPw = type === "password";
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="flex items-center justify-between gap-2">
        <span className="label-mono text-text-muted">{label}</span>
        {action}
      </span>
      <span className="relative flex items-center">
        <Icon name={icon} className="text-[18px] text-text-muted absolute left-3.5 pointer-events-none" />
        <input
          ref={ref}
          type={isPw && show ? "text" : type}
          className={`w-full rounded border border-outline bg-surface pl-10 ${isPw ? "pr-10" : "pr-3.5"} py-2.5 text-body-md placeholder:text-text-soft focus:border-ink focus:ring-1 focus:ring-ink transition-colors duration-state`}
          {...rest}
        />
        {isPw ? (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 text-text-muted hover:text-ink transition-colors duration-state"
          >
            <Icon name={show ? "visibility_off" : "visibility"} className="text-[18px]" />
          </button>
        ) : null}
      </span>
    </label>
  );
});

export default IconInput;
