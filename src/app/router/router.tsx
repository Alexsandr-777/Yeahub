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
import { ROUTES } from "@/shared/config";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: ROUTES.QUESTION,
        element: <QuestionsPage />,
      },
      {
        path: ROUTES.QUESTION_DETAILS,
        element: <QuestionDetailPage />,
      },
      {
        path: ROUTES.REGISTRATION,
        element: <RegistrationPage />,
      },
      {
        path: ROUTES.INTERVIEW,
        element: <InterviewPage />,
      },
      {
        path: ROUTES.TASKS,
        element: <TasksPage />,
      },
      {
        path: ROUTES.RESOURCES,
        element: <ResourcesPage />,
      },
      {
        path: ROUTES.COLLECTION,
        element: <CollectionsPage />,
      },
      {
        path: ROUTES.ANALYTICS,
        element: <AnalyticsPage />,
      },
    ],
  },
]);
