import type { ReactElement } from "react";

export interface TooltipProps {
  children: ReactElement;
  label: string;
  disable?: boolean;
}
