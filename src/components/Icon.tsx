import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";

type IconProps = {
  /** An icon imported from "@hugeicons/core-free-icons", e.g. Home01Icon */
  icon: IconSvgElement;
  /** Pixel size (width & height). Default 24. */
  size?: number;
  /** Stroke width. Default 1.5. */
  strokeWidth?: number;
  /** Color — defaults to currentColor so it inherits text color (brand teal, etc.) */
  color?: string;
  className?: string;
};

/**
 * Thin wrapper around Hugeicons with app-wide defaults.
 *
 * Usage:
 *   import { Icon } from "@/components/Icon";
 *   import { Home01Icon } from "@hugeicons/core-free-icons";
 *   <Icon icon={Home01Icon} />
 *   <span className="text-brand-500"><Icon icon={Home01Icon} size={20} /></span>
 */
export function Icon({
  icon,
  size = 24,
  strokeWidth = 1.5,
  color = "currentColor",
  className,
}: IconProps) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      color={color}
      className={className}
    />
  );
}
