import type { CSSProperties, ReactElement } from "react";
export function RegidiButton(props?: undefined): ReactElement;
export function RegidiButton(props: {
  lang?: string;
  dir?: "ltr" | "rtl" | "auto";
  theme?: "light" | "dark" | "auto";
  className?: string;
  unstyled?: boolean;
  style?: CSSProperties;
  disabled?: boolean;
  email?: boolean;
  endpoint?: string;
  onStart?: () => Promise<void>;
  onError?: (error: unknown) => void;
}): ReactElement;
