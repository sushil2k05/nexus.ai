import {
  forwardRef,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  asLink?: boolean;
  href?: string;
}

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm rounded-lg",
  md: "h-11 px-5 text-sm rounded-xl",
  lg: "h-12 px-6 text-[15px] rounded-xl",
};

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(135deg,#6366f1,#a855f7)] shadow-[0_10px_40px_-10px_rgba(124,124,255,0.7)] hover:brightness-110",
  secondary:
    "text-foreground border border-white/12 bg-white/[0.04] hover:bg-white/[0.08]",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]",
};

function createRipple(e: MouseEvent<HTMLButtonElement>) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const span = document.createElement("span");
  const size = Math.max(rect.width, rect.height);
  span.style.cssText = `position:absolute;left:${e.clientX - rect.left - size / 2}px;top:${
    e.clientY - rect.top - size / 2
  }px;width:${size}px;height:${size}px;border-radius:9999px;background:rgba(255,255,255,0.25);transform:scale(0);pointer-events:none;animation:ripple 600ms ease-out forwards;`;
  btn.appendChild(span);
  window.setTimeout(() => span.remove(), 620);
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", className = "", children, onClick, asLink, href, ...rest },
  ref,
) {
  const cls = `relative isolate inline-flex items-center justify-center gap-2 overflow-hidden font-medium tracking-tight transition-[transform,filter,background] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--electric] focus-visible:ring-offset-2 focus-visible:ring-offset-[--bg-base] ${sizes[size]} ${variants[variant]} ${className}`;

  if (asLink && href) {
    return (
      <a href={href} className={cls} onClick={(e) => createRipple(e as unknown as MouseEvent<HTMLButtonElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      className={cls}
      onClick={(e) => {
        createRipple(e);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
});
