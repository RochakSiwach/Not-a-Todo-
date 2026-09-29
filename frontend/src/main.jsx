import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Home from "./components/Home/Home.jsx";
import AddTask from "./components/AddTask/AddTask.jsx";
import ViewTask from "./components/ViewTask/ViewTask.jsx";
import TodoDetails from "./TaskDetail/TaskDetail.jsx";
import Login from './components/Login/Login.jsx'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SignUp from "./components/Signup/Signup.jsx";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Home />} /> 
      <Route element={<ProtectedRoute />}> 
        <Route path="add-tasks" element={<AddTask />} />
        <Route path="view-tasks" element={<ViewTask />} />
        <Route path="view-tasks/:id" element={<TodoDetails />} />
      </Route>
      <Route path="login" element= {<Login />}/>
      <Route path="signup" element= {<SignUp /> } />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastContainer position="bottom-right"/>
    <RouterProvider router={router} />
  </StrictMode>,
);
