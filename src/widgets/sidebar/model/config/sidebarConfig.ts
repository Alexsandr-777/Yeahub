import {
  Book,
  ChartPie,
  CircleQuestionMark,
  GalleryHorizontal,
  GraduationCap,
  House,
  ListChecks,
  PlayingCardsFan,
  SquareMousePointer,
} from "lucide-react";

import { ROUTES } from "@/shared/config";

export const sidebarConfigItems = [
  {
    id: "main",
    icon: House,
    label: "Главная",
    to: ROUTES.HOME,
  },
  {
    id: "education",
    label: "Обучение",
    icon: Book,
    items: [
      {
        icon: GraduationCap,
        label: "Собеседование",
        to: ROUTES.INTERVIEW,
      },
      {
        icon: SquareMousePointer,
        label: "Задачи",
        to: ROUTES.TASKS,
      },
    ],
  },
  {
    id: "knowledgeBase",
    label: "База знаний",
    icon: ListChecks,
    items: [
      {
        icon: GalleryHorizontal,
        label: "Ресурсы",
        to: ROUTES.RESOURCES,
      },
      {
        icon: CircleQuestionMark,
        label: "Вопросы",
        to: ROUTES.QUESTION,
      },
      {
        icon: PlayingCardsFan,
        label: "Коллекции",
        to: ROUTES.COLLECTION,
      },
    ],
  },
  {
    id: "analytics",
    label: "Аналитика",
    icon: ChartPie,
    to: ROUTES.ANALYTICS,
  },
];
