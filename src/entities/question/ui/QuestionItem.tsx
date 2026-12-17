import type { QuestionItem } from "@/entities/question/api/types";
import { useState } from "react";
import DOMPurify from "dompurify";
import ellipse from "@/shared/assets/icon/ellipse 3558.svg";
import chevronDownIcon from "@/shared/assets/icon/vectorDawn.svg";
import { QuestionBadge } from "@/entities/question/ui/QuestiionBadge";
import { QuestionPopover } from "@/entities/question/ui/QuestionPopover";

type QuestionItemProps = {
  question: QuestionItem;
};

export function QuestionItem({ question }: QuestionItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const sanitizedAnswer = DOMPurify.sanitize(question.shortAnswer ?? "");
  const handleToggleQuestion = () => setIsOpen((prev) => !prev);

  return (
    <div className="w-full flex flex-col  rounded-lg border-b border-border  shadow-[0_4px_10px_0_#6A63761A]">
      <button
        type="button"
        onClick={handleToggleQuestion}
        className="flex items-center justify-between py-4 px-6 gap-4"
        aria-expanded={isOpen}
      >
        <div className="w-full flex gap-2 items-center">
          <img src={ellipse} alt="" className="w-2 h-2 shrink-0 " />
          <span className=" text-lg leading-ui text-left">
            {question.title}
          </span>
        </div>

        <div className="w-6 h-6 cursor-pointer">
          <img
            src={chevronDownIcon}
            alt=""
            className={`w-4 h-auto shrink-0 transition-transform 
                duration-350 ${isOpen ? "rotate-180" : "rotate-0 "}`}
          />
        </div>
      </button>

      <div
        className={` grid transition-[grid-template-rows] duration-350 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        inert={!isOpen}
      >
        <div className=" min-h-0 overflow-hidden ">
          <div className=" w-full flex flex-col  gap-6 py-6 px-4">
            <div className="w-full flex justify-between  mt-6">
              <div className="flex items-center  gap-2.5">
                <QuestionBadge label="Рейтинг" value={question.rate} />
                <QuestionBadge label="Сложность" value={question.complexity} />
              </div>

              <QuestionPopover id={question.id} />
            </div>
            <div className="flex flex-col gap-6">
              {question.imageSrc && (
                <img
                  src={question.imageSrc}
                  alt="imgQuestion"
                  className="w-full rounded-2xl"
                />
              )}
              <div
                className="text-secondary"
                dangerouslySetInnerHTML={{ __html: sanitizedAnswer }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
