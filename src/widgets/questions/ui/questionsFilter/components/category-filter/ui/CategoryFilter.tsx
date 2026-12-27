import { useState } from "react";

import { useGetSkillsQuery } from "@/entities/skill";
import { useUrlParams } from "@/shared/model";
import { FilterOptionButton } from "@/shared/ui";
const VISIBLE_CATEGORIES = 7;

export function CategoryFilter() {
  const [isShowAll, setIsShowAll] = useState(false);
  const { skills, setFilterCategories } = useUrlParams();
  const responseSkils = useGetSkillsQuery({
    page: 1,
    limit: 15,
  });
  const { data } = responseSkils;

  const dataSkils = data?.data ?? [];
  console.log("всего", data?.total);
  console.log("ддлина", data?.data.length);

  const visibleCategory = isShowAll
    ? dataSkils
    : dataSkils.slice(0, VISIBLE_CATEGORIES);

  const handleToggleVisible = () => {
    setIsShowAll((prev) => !prev);
  };
  return (
    <div className="flex flex-col gap-2 ">
      <h3 className="font-normal leading-ui text-secondary text-sm">
        Категории вопросов
      </h3>
      <div className="flex flex-wrap gap-2">
        {visibleCategory.map((category) => (
          <FilterOptionButton
            key={category.id}
            isSelected={skills.includes(String(category.id))}
            onClick={() => setFilterCategories(String(category.id))}
          >
            {String(category.title)}
          </FilterOptionButton>
        ))}
      </div>
      <button
        onClick={handleToggleVisible}
        className="border-none text-primary text-sm  w-fit"
      >
        {isShowAll ? "свернуть" : "смотреть все"}
      </button>
    </div>
  );
}
