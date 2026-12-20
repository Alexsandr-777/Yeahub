import { QuestionList } from "@/widgets/question/ui/QuestionList";

export function QuestionsPage() {
  return (
    <div
      className="flex flex-1 w-full max-w-[1216px] mx-auto py-6 px-5 
      rounded-3xl bg-[#FFFFFF] mt-[42px]"
    >
      <QuestionList />
    </div>
  );
}
