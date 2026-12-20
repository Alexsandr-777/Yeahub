import * as RadixTooltip from "@radix-ui/react-tooltip";
import { useState } from "react";

import type { TooltipProps } from "../model/type/type";

export function Tooltip({ children, label, disable }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const handleOpenTooltip = (value: boolean) => {
    if (disable) {
      setOpen(false);
    } else {
      setOpen(value);
    }
  };

  return (
    <RadixTooltip.Provider delayDuration={150}>
      <RadixTooltip.Root
        open={open && !disable}
        onOpenChange={handleOpenTooltip}
      >
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side="right"
            sideOffset={8}
            className="z-100 bg-white rounded-2xl border
                 border-primary px-3 py-3 text-sm font-medium
                 text-secondary"
          >
            {label}
            <RadixTooltip.Arrow
              width={10}
              height={6}
              className="fill-primary "
            />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
