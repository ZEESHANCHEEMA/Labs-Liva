'use client';

import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type CtaSize = 'sm' | 'md' | 'lg';

type CommonProps = {
  children: ReactNode;
  size?: CtaSize;
  wrapperClassName?: string;
  buttonClassName?: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
};

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onClick'>;

const sizeClasses: Record<CtaSize, string> = {
  sm: 'px-5 py-2 text-[11px]',
  md: 'px-7 py-3 text-xs',
  lg: 'px-8 py-4 text-xs',
};

export default function AnimatedCtaButton({
  children,
  size = 'lg',
  wrapperClassName,
  buttonClassName,
  href,
  onClick,
  type = 'button',
  ...buttonProps
}: ButtonProps) {
  const contentClassName = cn(
    'relative inline-flex items-center gap-2 rounded-md bg-primary px-2 text-primary-foreground transition-all duration-300 ease-in-out',
    "before:pointer-events-none before:absolute before:top-0 before:left-0 before:h-full before:w-full before:origin-left before:scale-x-0 before:rounded-md before:bg-primary-hover before:transition-transform before:duration-300 before:content-[''] hover:before:scale-x-100",
    wrapperClassName,
  );

  const innerClassName = cn(
    'relative inline-flex items-center justify-center overflow-hidden rounded-md bg-transparent font-bold tracking-[0.12em] uppercase transition-all duration-300',
    'text-primary-foreground hover:!bg-transparent',
    sizeClasses[size],
    buttonClassName,
  );

  const chrome = (
    <>
      <span className="absolute right-0 top-2 h-0 w-3 border-t-2 border-white transition-all duration-300 group-hover:w-0" />
      <span className="absolute right-0 top-2 h-3 w-0.5 border-l-2 border-white transition-all duration-300 group-hover:top-5" />
      <span className="absolute right-0 bottom-2 h-0 w-0 border-b-2 border-white transition-all duration-300 group-hover:w-3" />
      <span className="absolute left-0 bottom-2 h-0 w-3 border-t-2 border-white transition-all duration-300 group-hover:w-0" />
      <span className="absolute left-0 bottom-2 h-3 w-0.5 border-l-2 border-white transition-all duration-300 group-hover:bottom-5" />
      <span className="absolute left-0 top-2 h-0 w-0 border-b-2 border-white transition-all duration-300 group-hover:w-3" />
    </>
  );

  if (href) {
    const isInternal = href.startsWith('/');

    if (isInternal) {
      return (
        <div className={cn('group relative w-fit rounded-md', contentClassName)}>
          <div className="relative h-full bg-transparent">
            {chrome}
            <Link href={href} onClick={onClick as MouseEventHandler<HTMLAnchorElement>} className={innerClassName}>
              <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div className={cn('group relative w-fit rounded-md', contentClassName)}>
        <div className="relative h-full bg-transparent">
          {chrome}
          <a href={href} onClick={onClick as MouseEventHandler<HTMLAnchorElement>} className={innerClassName}>
            <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('group relative w-fit rounded-md', contentClassName)}>
      <div className="relative h-full bg-transparent">
        {chrome}
        <button
          type={type}
          onClick={onClick as MouseEventHandler<HTMLButtonElement>}
          className={innerClassName}
          {...buttonProps}
        >
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </button>
      </div>
    </div>
  );
}
