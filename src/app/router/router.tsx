import { createBrowserRouter } from "react-router";

import MainLayout from "@/app/layouts/MainLayout";
import { AnalyticsPage } from "@/pages/analytics";
import { CollectionsPage } from "@/pages/collections";
import { HomePage } from "@/pages/home";
import { InterviewPage } from "@/pages/interview";
import { QuestionDetailPage } from "@/pages/question-details";
import { QuestionsPage } from "@/pages/questions";
import { RegistrationPage } from "@/pages/registration";
import { ResourcesPage } from "@/pages/resources";
import { TasksPage } from "@/pages/tasks";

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
