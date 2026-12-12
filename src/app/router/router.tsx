import { createBrowserRouter } from "react-router";
import MainLayout from "@/app/layouts/MainLayout";
import { QuestionsPage } from "@/pages/questions/ui/QuestionsPage";
import { QuestionDetailPage } from "@/pages/question-details/ui/QuestionDetailPage";
import { RegistrationPage } from "@/pages/registration/ui/RegistrationPage";
import { HomePage } from "@/pages/home/ui/HomePage";
import { InterviewPage } from "@/pages/Interview/ui/InterviewPage";
import { TasksPage } from "@/pages/tasks/ui/TasksPage";
import { ResourcesPage } from "@/pages/resources/ui/ResourcesPage";
import { CollectionsPage } from "@/pages/collections/ui/CollectionsPage";
import { AnalyticsPage } from "@/pages/analytics/ui/AnalyticsPage";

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
      {
        path: "interview",
        element: <InterviewPage />,
      },
      {
        path: "tasks",
        element: <TasksPage />,
      },
      {
        path: "resources",
        element: <ResourcesPage />,
      },
      {
        path: "collections",
        element: <CollectionsPage />,
      },
      {
        path: "analytics",
        element: <AnalyticsPage />,
      },
    ],
  },
]);
