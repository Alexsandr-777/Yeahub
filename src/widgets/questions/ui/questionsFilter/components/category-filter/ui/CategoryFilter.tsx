import { useState } from "react";

import { FilterOptionButton } from "@/shared/ui";

import { categoryConfig } from "../config/categoryConfig";

export function CategoryFilter() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const onFilterClick = (id: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  return (
    <div>
      <h3 className="font-normal leading-ui text-secondary text-sm">
        Категории вопросов
      </h3>
      <div className="flex flex-wrap gap-2">
        {categoryConfig.map((category) => (
          <FilterOptionButton
            key={category.id}
            isSelected={selectedCategories.includes(category.id)}
            onClick={() => onFilterClick(category.id)}
          >
            {category.label}
          </FilterOptionButton>
        ))}
      </div>
    </div>
  );
}
