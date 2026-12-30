import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'icon';

interface CommonProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type AnchorButtonProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-DEFAULT bg-teal text-teal-ink font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-teal-hover hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-blue focus-visible:ring-offset-2 active:bg-teal-hover disabled:opacity-50 disabled:cursor-not-allowed',
  secondary:
    'inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-DEFAULT bg-white text-deep-blue border border-deep-blue font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-pale-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
  icon:
    'inline-flex items-center justify-center w-10 h-10 rounded-DEFAULT bg-off-white text-deep-blue border border-border-subtle transition-colors duration-state-change ease-state-change hover:bg-pale-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal',
};

/**
 * Reusable button component matching the clinic design system (Primary, Secondary, Icon).
 */
export function Button(props: ButtonProps) {
  const { variant = 'primary', className = '', children, ...rest } = props;
  const classes = `${variantStyles[variant]} ${className}`.trim();

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
