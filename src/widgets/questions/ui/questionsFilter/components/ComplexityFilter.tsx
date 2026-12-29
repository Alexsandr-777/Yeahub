import { useUrlParams } from "@/shared/model";
import { FilterOptionButton } from "@/shared/ui";

import { comlexityConfig } from "../config/comlexityConfig";

export function ComplexityFilter() {
  const { toggleComplexityFilter, complexity } = useUrlParams();

  return (
    <div className="flex gap-2">
      {comlexityConfig.map((item) => (
        <FilterOptionButton
          key={item.id}
          isSelected={complexity.includes(String(item.value))}
          onClick={() => toggleComplexityFilter(item.id, item.value)}
        >
          {item.label}
        </FilterOptionButton>
      ))}
    </div>
  );
}
