import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import Review from "./pages/Review";
// import Intro from "./pages/Intro";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      
    },
    {
      path: "/quiz",
      element: <Quiz />,
    },
    {
      path: "/results",
      element: <Results />,
    },

     {
      path: "/review",
      element: <Review />,
    },

    // {
    //   path:"/intro",
    //   element:<Intro />
    // }
  ]);

  return <RouterProvider router={router} />;

  
};

export default App;
