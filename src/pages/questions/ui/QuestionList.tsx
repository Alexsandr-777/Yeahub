import { useGetQuestionsQuery } from "@/entities/question/api/questionApi";
import { QuestionItem } from "@/entities/question/ui/QuestionItem";
import { QuestionListError } from "@/pages/questions/ui/QuestionListError";
import { RegistrationBanner } from "@/pages/questions/ui/RegistrationBanner";
import { LoaderSpiner } from "@/shared/ui/loader-spinner/LoaderSpiner";

export function QuestionList() {
  const questionsList = useGetQuestionsQuery({
    page: 1,
    limit: 10,
  });
  console.log(questionsList);
  console.log(questionsList.data?.data);
  const questions = questionsList.data?.data;
  if (questionsList.isLoading)
    return (
      <div className="flex items-center justify-center w-full h-100">
        <LoaderSpiner />
      </div>
    );
  if (questionsList.error) return <QuestionListError />;
  if (!questions?.length)
    return (
      <div>
        <p>Список вопросов пуст</p>
      </div>
    );

  return (
    <div className="flex flex-col gap-6 mb-[130px]">
      <h3 className="w-full h-12 border-b-[0.5px] border-[#E8E8E8]  text-2xl leading-[1.2]">
        Вопросы React, JavaScript
      </h3>
      <ul className="flex flex-col gap-6">
        {questions.map((question) => (
          <li key={question.id}>
            <QuestionItem question={question} />
          </li>
        ))}
      </ul>
      <RegistrationBanner />
    </div>
  );
}
