/**
 * Primary CTA and action button for Huella Local interfaces.
 * Use `primary` for the main action, `secondary` for alternatives on light backgrounds,
 * `inverse` on azul or photos (the website Hero button) and `ghost` for text links.
 *
 */
export interface ButtonProps {
  /** Button label or content */
  children: React.ReactNode;
  /** Visual style variant (`dark` is deprecated and renders as `secondary`) */
  variant?: 'primary' | 'secondary' | 'inverse' | 'ghost' | 'dark';
  /** Size preset (`lg` is deprecated and renders as `md`) */
  size?: 'sm' | 'md' | 'lg';
  /** If provided, renders as an `<a>` tag with this href */
  href?: string;
  /** Disables interaction and mutes opacity */
  disabled?: boolean;
  /** Click handler (ignored when disabled) */
  onClick?: () => void;
  /** HTML button type attribute (only when not using href) */
  type?: 'button' | 'submit' | 'reset';
}
