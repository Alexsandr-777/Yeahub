import { createBrowserRouter } from "react-router";
import MainLayout from "@/app/layouts/MainLayout";
import { QuestionsPage } from "@/pages/questions/ui/QuestionsPage";
import { QuestionDetailPage } from "@/pages/question-details/ui/QuestionDetailPage";
import { RegistrationPage } from "@/pages/registration/ui/RegistrationPage";
import { HomePage } from "@/pages/home/ui/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "questions",
        element: <QuestionsPage />,
      },
      {
        path: "questions/:id",
        element: <QuestionDetailPage />,
      },
      {
        path: "registration",
        element: <RegistrationPage />,
      },
    ],
  },
]);
