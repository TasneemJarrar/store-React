import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home/Home";
import Categories from "./pages/category/Categories";

const router = createBrowserRouter(
  [
    {
      path:'/',
      element:<MainLayout />,
      children:[
        {
          index: true,
          element: <Home />
        },
        {
          path: 'categories',
          element: <Categories />
        }
      ]
    }
  ]
)

export default router;