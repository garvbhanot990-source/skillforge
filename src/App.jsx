import router from "./routes/router";
import { RouterProvider } from "@tanstack/react-router";
import { Userprovider } from "./context/UserContext";
import { LearningProvider } from "./context/LearningContext";

function App(){
  return(
    <>
    <Userprovider>
    <LearningProvider>
        <RouterProvider router={router} />
    </LearningProvider>
    </Userprovider>
    </>
  )
}

export default App;