import { createBrowserRouter } from "react-router";
import MainLayout from "@/app/layouts/MainLayout";
import { QuestionsPage } from "@/pages/questions";
import { QuestionDetailPage } from "@/pages/question-details";
import { RegistrationPage } from "@/pages/registration";
import { HomePage } from "@/pages/home";
import { InterviewPage } from "@/pages/Interview";
import { TasksPage } from "@/pages/tasks";
import { ResourcesPage } from "@/pages/resources";
import { CollectionsPage } from "@/pages/collections";
import { AnalyticsPage } from "@/pages/analytics";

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
