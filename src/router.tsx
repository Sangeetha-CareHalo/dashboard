import { createBrowserRouter } from "react-router-dom";
import HomePage from "@/pages/home/HomePage";
import DashboardLayout from "./layouts/DashboardLayout";
import RootLayout from "./layouts/RootLayout";
import LoginPage from "./pages/login/LoginPage";
import ForgotPasswordPage from "./pages/forgot-password/ForgotPasswordPage";
import BlogManagement from "./pages/blog/BlogManagement";
import CategoryPage from "./pages/category/CategoryPage";
import AddBlog from "./pages/blog/AddBlog";
import UpdateBlog from "./pages/blog/UpdateBlog";
import ProfilePage from "./pages/profile/ProfilePage";
import AddWebinar from "./pages/webinars/AddWebinar";
import WebinarsManagmenet from "./pages/webinars/WebinarsManagmenet";
import UpdateWebinar from "./pages/webinars/UpdateWebinar";
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <LoginPage />,
      },
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            path: "",
            element: <HomePage />,
          },
          {
            path: "blog-management",
            element: <BlogManagement />,
          },
          {
            path: "blog-management/add",
            element: <AddBlog />,
          },
          {
            path: "blog-management/update/:id",
            element: <UpdateBlog />,
          },
          {
            path: "webinars-management",
            element: <WebinarsManagmenet />,
          },
          {
            path: "webinars-management/add",
            element: <AddWebinar />,
          },
          {
            path: "webinars-management/update/:id",
            element: <UpdateWebinar />,
          },
          {
            path: "profile",
            element: <ProfilePage />,
          },
          {
            path: "category-management",
            element: <CategoryPage />,
          },
        ],
      },
      {
        path: "forgot-password",
        element: <ForgotPasswordPage />,
      },
    ],
  },
]);

export default router;
