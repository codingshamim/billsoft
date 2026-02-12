import { FormHTMLAttributes, ReactNode } from "react";

// Form Component
interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  children: ReactNode;
}
export function Form({ children, className = "", ...props }: FormProps) {
  return (
    <form className={className} {...props}>
      <div className="space-y-4 md:space-y-6">{children}</div>
    </form>
  );
}
