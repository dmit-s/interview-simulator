import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HomePage } from "@/pages/home";
import { RoomPage } from "@/pages/room";
import { routerPaths } from "@/shared/config/routerPaths";

const router = createBrowserRouter([
  {
    path: routerPaths.home,
    element: <HomePage />,
  },
  {
    path: routerPaths.room(),
    element: <RoomPage />,
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
