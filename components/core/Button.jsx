import React, { useState } from 'react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  disabled = false,
  onClick,
  type = 'button',
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  // `dark` y `lg` quedaron en desuso; se mantienen como alias para no romper piezas antiguas.
  const kind = variant === 'dark' ? 'secondary' : variant;

  const sizes = {
    sm: { fontSize: '14px', minHeight: '44px', padding: '6px 18px' },
    md: { fontSize: 'var(--text-base)', minHeight: '48px', padding: '8px 24px' },
  };

  const baseVariants = {
    primary:   { backgroundColor: 'var(--color-accent)', color: '#fff', borderColor: 'var(--color-accent)' },
    secondary: { backgroundColor: 'transparent', color: 'var(--color-text)', borderColor: 'var(--color-primary)' },
    inverse:   { backgroundColor: 'transparent', color: '#fff', borderColor: '#fff' },
    ghost:     { backgroundColor: 'transparent', color: 'var(--color-primary)', borderColor: 'transparent' },
  };

  const hoverVariants = {
    primary:   { backgroundColor: '#fff', color: 'var(--color-text)' },
    secondary: { backgroundColor: 'var(--color-primary)', color: '#fff' },
    inverse:   { backgroundColor: '#fff', color: 'var(--color-primary)' },
    ghost:     { color: 'var(--color-accent)' },
  };

  const active = (hovered || focused) && !disabled;

  const style = {
    fontFamily: 'var(--font-primary)',
    fontWeight: 'var(--font-semibold)',
    borderRadius: 'var(--radius-button)',
    borderWidth: '1.5px',
    borderStyle: 'solid',
    boxShadow: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    textAlign: 'center',
    textDecoration: 'none',
    transition: 'all var(--transition-base)',
    opacity: disabled ? 0.5 : 1,
    lineHeight: 1.25,
    ...(sizes[size] || sizes.md),
    ...baseVariants[kind],
    ...(active ? { ...hoverVariants[kind], transform: 'translateY(-1px)' } : {}),
    ...(focused ? { outline: `3px solid ${kind === 'inverse' ? '#fff' : 'var(--color-primary)'}`, outlineOffset: '3px' } : {}),
  };

  const handlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: (e) => setFocused(e.currentTarget.matches(':focus-visible')),
    onBlur: () => setFocused(false),
    onClick: disabled ? undefined : onClick,
  };

  if (href) {
    return <a href={href} style={style} {...handlers}>{children}</a>;
  }
  return <button type={type} style={style} disabled={disabled} {...handlers}>{children}</button>;
}
