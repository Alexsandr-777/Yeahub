import { QuestionList } from "@/widgets/questions";

export function QuestionsPage() {
  return (
    <div
      className="flex flex-1 w-full max-w-[1216px] mx-auto py-6 px-5 
      rounded-3xl bg-[#FFFFFF] mt-10.5"
    >
      <QuestionList />
    </div>
  );
}
