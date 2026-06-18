// import {BrowserRouter, RouterProvider} from "react-router-dom";
// import {router} from "./router.jsx";
// function App(){
//     return(<>
//             <BrowserRouter>
//                 <RouterProvider router={router} />
//             </BrowserRouter>
            
//         </>
//         );
        
    
// }
// export default App;
import { Outlet } from "react-router-dom";

function App() {
  return <Outlet />;
}

export default App;