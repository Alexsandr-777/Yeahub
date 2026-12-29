// TODO: добавить проверку на некорректный page в URL ( page=qwerer)
// Сейчас используется page=1 но сам URL не исправляется
//подумать над переносом в фичи


import { useSearchParams } from "react-router";

export function useUrlParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageNumber = Number(searchParams.get("page") ?? 1);
  const page = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;
  const search = searchParams.get("search") ?? "";
  const skills = searchParams.getAll("skills");
  const complexity = searchParams.getAll("complexity");

  const setPage = (pageNumber: number, replace = false) => {
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev);
        params.set("page", String(pageNumber));
        return params;
      },
      { replace: replace, preventScrollReset: true },
    );
  };
  const deleteParams = (key: string) => {
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev);
        params.delete(key);
        params.set("page", "1");
        return params;
      },
      { preventScrollReset: true },
    );
  };

  const setSearch = (valueInput: string, replace = false) => {
    setSearchParams(
      (prev) => {
        const searchParam = new URLSearchParams(prev);
        if (valueInput.trim() === "") {
          searchParam.delete("search");
        } else {
          searchParam.set("search", valueInput);
        }

        searchParam.set("page", "1");
        return searchParam;
      },
      { replace: replace, preventScrollReset: true },
    );
  };
  const toggleSkillFilter = (id: string, replace = false) => {
    setSearchParams(
      (prev) => {
        const searchParam = new URLSearchParams(prev);
        const currentSkills = searchParam.getAll("skills");
        if (!id) {
          searchParam.delete("skills");
        } else {
          if (currentSkills.includes(id)) {
            searchParam.delete("skills", id);
          } else {
            searchParam.append("skills", id);
          }
        }

        searchParam.set("page", "1");
        return searchParam;
      },
      { replace: replace, preventScrollReset: true },
    );
  };

  const toggleComplexityFilter = (
    id: string,
    values: number[],
    replace = false,
  ) => {
    setSearchParams(
      (prev) => {
        const searchParam = new URLSearchParams(prev);
        const currentComplexity = searchParam.getAll("complexity");
        const isSelected = values.every((number) =>
          currentComplexity.includes(String(number)),
        );
        const deleteRange = () => {
          for (const num of values) {
            searchParam.delete("complexity", String(num));
          }
        };
        const addRange = () =>
          values.forEach((num) =>
            searchParam.append("complexity", String(num)),
          );
        if (!id) {
          searchParam.delete("complexity");
        } else {
          if (isSelected) {
            deleteRange();
          } else {
            addRange();
          }
        }
        searchParam.set("page", "1");
        return searchParam;
      },
      { replace: replace, preventScrollReset: true },
    );
  };

    return {
      page,
      setPage,
      deleteParams,
      search,
      setSearch,
      skills,
      toggleSkillFilter,
      complexity,
      toggleComplexityFilter
    };
}
