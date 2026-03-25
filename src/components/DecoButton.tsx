import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface DecoButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export default function DecoButton({
  children,
  variant = 'primary',
  className = '',
  disabled,
  ...props
}: DecoButtonProps) {
  return (
    <button
      type="button"
      className={`deco-button deco-button--${variant} ${className}`.trim()}
      disabled={disabled}
      {...props}
    >
      <span className="deco-button__inner">{children}</span>
    </button>
  );
}
