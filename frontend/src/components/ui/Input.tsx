import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError = false, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full h-11 px-4 rounded-xl border bg-white text-sm text-slate-900 focus:outline-none transition-shadow",
          hasError
            ? "border-red-300 focus:ring-2 focus:ring-red-400"
            : "border-slate-300 focus:ring-2 focus:ring-emerald-500",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
export default Input;
