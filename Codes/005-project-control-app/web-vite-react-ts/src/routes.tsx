import { BrowserRouter, Route, Routes } from "react-router-dom"
import App from "./App"
import ListProjects from "./pages/ListProjects"
import CreateProject from "./pages/CreateProject"
import UpdateProject from "./pages/UpdateProject"
import DeleteProject from "./pages/DeleteProject"
import ListTasks from "./pages/tasks/ListTasks"
import CreateTask from "./pages/tasks/CreateTask"
import UpdateTask from "./pages/tasks/UpdateTask"

const AppRoutes = () => {

    return(
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={ <App /> }
                />

                <Route
                    path="/projects"
                    element={ <ListProjects /> }
                />

                <Route
                    path="/projects/create"
                    element={<CreateProject />}
                />

                <Route 
                    path="/projects/:id"
                    element={<UpdateProject />}
                />

                <Route 
                    path="/projects/:id/delete"
                    element={<DeleteProject />}
                />

                <Route
                    path="/tasks"
                    element={<ListTasks />}
                />

                <Route
                    path="/tasks/create"
                    element={<CreateTask />}
                />

                <Route
                    path="/tasks/:id"
                    element={<UpdateTask />}
                />

            </Routes>
        </BrowserRouter>
    )

}

export default AppRoutes