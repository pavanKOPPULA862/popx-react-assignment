import {RouterProvider} from "react-router-dom";
import {router} from "./router.jsx";
function App(){
    return(<>
            <RouterProvider router={router} />
            <h1>Welcome to app</h1>
        </>
        );
        
    
}
export default App;