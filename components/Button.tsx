import React from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "danger" | "warning" | "secondary" | "link";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  href?: string;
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
  href,
  ...props
}: ButtonProps) => {
  const isLinkVariant = variant === "link";

  // Variant styles — dynamically responsive to the active section scheme
  let variantClasses = "";

  if (variant === "primary") {
    variantClasses = `
      bg-[var(--scheme-brand,#1e90ff)] text-[var(--scheme-btn-text,#ffffff)] 
      hover:brightness-95 
      border-[var(--scheme-brand-shadow,#1d4ed8)] 
      shadow-[0_4px_0_0_var(--scheme-brand-shadow,#1d4ed8)]
      active:shadow-[0_2px_0_0_var(--scheme-brand-shadow,#1d4ed8)]
      hover:-translate-y-px active:translate-y-px
      rounded-full border
    `;
  } else if (variant === "danger") {
    variantClasses = `
      bg-accent-red text-white 
      border-red-700 
      shadow-[0_4px_0_0_#b91c1c]
      active:shadow-[0_2px_0_0_#b91c1c]
      hover:-translate-y-px active:translate-y-px
      rounded-full border
    `;
  } else if (variant === "warning") {
    variantClasses = `
      bg-accent-yellow text-black 
      border-yellow-700 
      shadow-[0_4px_0_0_#a16207]
      active:shadow-[0_2px_0_0_#a16207]
      hover:-translate-y-px active:translate-y-px
      rounded-full border
    `;
  } else if (variant === "secondary") {
    variantClasses = `
      bg-[var(--scheme-card-bg,#ffffff)] text-[var(--scheme-text,#0d0a05)] 
      border-[var(--scheme-border,#dadad9)] 
      shadow-[0_4px_0_0_var(--scheme-border,#dadad9)]
      active:shadow-[0_2px_0_0_var(--scheme-border,#dadad9)]
      hover:-translate-y-px active:translate-y-px
      rounded-full border
    `;
  } else if (variant === "link") {
    variantClasses = `
      bg-transparent text-[var(--scheme-text,#0d0a05)] 
      hover:text-[var(--scheme-brand,#1e90ff)] 
      border-transparent shadow-none 
      p-0 font-semibold group/btn
    `;
  }

  // Responsive Size styles
  let sizeClasses = "";

  if (isLinkVariant) {
    if (size === "sm") {
      sizeClasses = "text-sm gap-1.5 py-0.5";
    } else if (size === "md") {
      sizeClasses = "text-sm sm:text-base gap-2 py-1";
    } else if (size === "lg") {
      sizeClasses = "text-base sm:text-lg gap-2 py-1.5";
    }
  } else {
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
  }

  const combinedClasses = `
    inline-flex items-center ${isLinkVariant ? "justify-start" : "justify-center"}
    cursor-pointer 
    transition-all duration-150 ease-in-out
    disabled:opacity-50 
    disabled:cursor-not-allowed
    w-auto
    ${fullWidth ? "w-full" : ""}
    ${variantClasses}
    ${sizeClasses}
    ${className}
  `;

  // Default chevron icon for link variant if no rightIcon is explicitly provided
  const effectiveRightIcon =
    rightIcon ??
    (isLinkVariant ? (
      <svg
        className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    ) : null);

  const content = (
    <>
      {/* Spinner */}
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

      {/* Left Icon */}
      {!loading && leftIcon && (
        <span className="flex items-center text-sm sm:text-base">
          {leftIcon}
        </span>
      )}

      {/* Text */}
      <span className="whitespace-nowrap">{children}</span>

      {/* Right Icon */}
      {!loading && effectiveRightIcon && (
        <span className="flex items-center text-sm sm:text-base">
          {effectiveRightIcon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses} onClick={props.onClick as any}>
        {content}
      </Link>
    );
  }

  return (
    <button
      disabled={disabled || loading}
      className={combinedClasses}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;
