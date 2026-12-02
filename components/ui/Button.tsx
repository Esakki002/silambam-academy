import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  external,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium tracking-wide transition-all duration-200 select-none min-h-[44px] px-6 text-sm active:translate-y-[1px] disabled:opacity-50 disabled:pointer-events-none rounded-none";
  
  const variantStyles = {
    primary: "bg-saffron text-warm font-semibold hover:bg-[var(--color-saffron-hover,#9B0D12)] focus:ring-2 focus:ring-saffron focus:ring-offset-2",
    secondary: "bg-navy text-warm hover:bg-[var(--color-navy-light,#222222)] focus:ring-2 focus:ring-navy focus:ring-offset-2",
    outline: "border border-steel text-navy hover:border-navy hover:bg-sand/30 focus:ring-2 focus:ring-steel",
    ghost: "text-navy hover:text-saffron hover:bg-sand/20 focus:ring-2 focus:ring-saffron"
  };

  const sizeStyles = {
    sm: "min-h-[40px] px-4 text-xs",
    md: "min-h-[44px] px-6 text-sm",
    lg: "min-h-[50px] px-8 text-base"
  };

  const combinedClass = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClass}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClass} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

