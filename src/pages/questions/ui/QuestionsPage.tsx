import { QuestionList } from "@/widgets/questions";
import { FilterPanel } from "@/widgets/questions/ui/questionsFilter/FilterPanel";

export function QuestionsPage() {
  return (
    <div
      className="grid grid-cols-[minmax(0,1fr)_360px] gap-6 items-start w-full  py-6 px-5 
      rounded-3xl  mt-10.5"
    >
      <QuestionList />
      <FilterPanel />
    </div>
  );
}
