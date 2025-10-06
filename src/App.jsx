import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import "./App.css";
import Body from "./components/Body";
import Header from "./components/Header";
import VideoSection from "./components/VideoSection";
import WatchPage from "./components/WatchPage";

// Layout component to show Header always
const AppLayout = () => {
  return (
    <div>
      <Header />
      <Outlet /> {/* This will render the child routes */}
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />, // Use AppLayout so Header is always visible
    children: [
      {
        path: "/",
        element: <Body />, // Body wraps VideoSection and others
        children: [
          {
            path: "/",
            element: <VideoSection />,
          },
          {
            path: "watch",
            element: <WatchPage />,
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={appRouter} />;
};

export default App;
