import { DiamondDSTheme, ThemeProvider } from "@diamondlightsource/sci-react-ui";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Layout from "./components/Layout";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import Dashboard from "./components/Dashboard";

const router = createBrowserRouter([
    {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "/dashboard",
        Component: Dashboard,
      },
    ],
  },
])

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={DiamondDSTheme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
