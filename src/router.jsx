import {createBrowserRouter} from "react-router-dom";
import Welcome from "./pages/Welcome.jsx";
import Login from "./pages/Login";
import Signup from "./pages/Signup"; 
import Account from "./pages/Account";
import App from "./App.jsx";
// export const router=createBrowserRouter(
//     [
//         {
//             path:"/",
//             element:<Welcome/> 
//         },
//         {
//             path:"/login",
//             element:<Login/>,

//         }
//         ,
//         {
//             path:"/signup",
//             element:<Signup/>,

//         },
//         {
//             path:"/account",
//             element:<Account/>,
//         }

//     ]
// )
export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,  
    children: [
      { path: "/", element: <Welcome /> },
      { path: "/signup", element: <Signup /> },
      { path: "/account", element: <Account /> },
      { path: "/login", element: <Login /> },
    ],
  },
]);