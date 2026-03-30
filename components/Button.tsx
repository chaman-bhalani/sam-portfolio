import React from "react";

type ButtonVariant = "primary" | "danger" | "warning" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
};

const Button = ({
  children,
  className = "",
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  fullWidth = false,
  ...props
}: ButtonProps) => {
  //  Variant styles
  let variantClasses = "";

  if (variant === "primary") {
    variantClasses = `
      bg-brand-primary text-white 
      hover:bg-brand-primaryHover 
      border-blue-700 
      shadow-[0_4px_0_0_#1d4ed8]
      active:shadow-[0_2px_0_0_#1d4ed8]
    `;
  } else if (variant === "danger") {
    variantClasses = `
      bg-accent-red text-white 
      border-red-700 
      shadow-[0_4px_0_0_#b91c1c]
      active:shadow-[0_2px_0_0_#b91c1c]
    `;
  } else if (variant === "warning") {
    variantClasses = `
      bg-accent-yellow text-black 
      border-yellow-700 
      shadow-[0_4px_0_0_#a16207]
      active:shadow-[0_2px_0_0_#a16207]
    `;
  } else if (variant === "secondary") {
    variantClasses = `
      bg-white text-text-primary 
      border-gray-300 
      shadow-[0_4px_0_0_#B6B5B4]
      active:shadow-[0_2px_0_0_#B6B5B4]
    `;
  }

  //  Responsive Size styles
  let sizeClasses = "";

  if (size === "sm") {
    sizeClasses = `
      px-3 py-1 text-sm gap-1
      sm:px-4 sm:py-2
    `;
  } else if (size === "md") {
    sizeClasses = `
      px-4 py-2 text-sm
      sm:px-5 sm:py-2.5 sm:text-base
      md:px-6 md:py-3
      gap-2
    `;
  } else if (size === "lg") {
    sizeClasses = `
      px-5 py-2.5 text-base
      sm:px-6 sm:py-3 sm:text-lg
      md:px-8 md:py-3.5
      gap-2 rounded-full
    `;
  }

  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center
        
        border
        rounded-full
        cursor-pointer 

        transition-all duration-150 ease-in-out

        hover:-translate-y-px
        active:translate-y-px

        disabled:opacity-50 
        disabled:cursor-not-allowed

        w-auto
        ${fullWidth ? "w-full" : ""}

        ${variantClasses}
        ${sizeClasses}
        ${className}
      `}
      {...props}
    >
      {/*  Spinner */}
      {loading && (
        <span
          className="
            w-4 h-4 
            border-2 
            border-white/40 
            border-t-white 
            rounded-full 
            animate-spin
          "
        />
      )}

      {/*  Left Icon */}
      {!loading && leftIcon && (
        <span className="flex items-center text-sm sm:text-base">
          {leftIcon}
        </span>
      )}

      {/*  Text */}
      <span className="whitespace-nowrap">{children}</span>

      {/*  Right Icon */}
      {!loading && rightIcon && (
        <span className="flex items-center text-sm sm:text-base">
          {rightIcon}
        </span>
      )}
    </button>
  );
};

export default Button;
