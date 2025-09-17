import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Signup from "../components/Signup";
import Signin from "../components/Signin";
import Landing from "../components/Landing";
import CreateBootcamp from "../components/CreateBootCamp";
import CreateCourse from "../components/CreateCourse";
import UpdateBootCamp from "../components/UpdateBootCamp";
import Home from "../components/Home";
import AllBootCamp from "../components/AllBootCamp";

let routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element:<Home/>
      },
      {
        path:"/signup",
        element: <Signup />,
      },
      {
        path: "Signin",
        element: <Signin />,
      },
      {
        path: "landing",
        element: <Landing />,
      },
      {
        path: "/create-bootcamp",
        element: <CreateBootcamp />,
      },
      {
        path:"/create-course",
        element:<CreateCourse/>
      },
      {
        path:"/update-bootcamp",
        element:<UpdateBootCamp/>,
      },
      {
        path:"/AllBootCamp",
        element:<AllBootCamp/>
      }
    ],
  },
]);

export default routes;
