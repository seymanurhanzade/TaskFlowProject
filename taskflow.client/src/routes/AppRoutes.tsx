import {  Routes, Route, Navigate, Outlet } from "react-router-dom";

import HomeComponent from "../pages/HomeComponent";
import RegisterComponent from "../pages/RegisterComponent";
import LoginComponent from "../pages/LoginComponent";
import TasksComponent from "../pages/TasksComponent";
import ProjectsComponent from "../pages/ProjectsComponent";
import CalendarComponent from "../pages/CalendarComponent";
import { isAuthenticated } from "../hooks/authStorage";
import ProjectDetailComponent from "../pages/ProjectDetailComponent";
import NavbarComponent from "../components/NavbarComponent";
import WorkspaceMembersComponent from "../pages/WorkspaceMembersComponent";

function AppRouter() {
    
    const ProtectedRoute = () => {
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="row w-0">
            <div className="col-md-2">
                <NavbarComponent />
            </div>

            <div className="col-md-10">
                <Outlet />
            </div>
        </div>
    );
};

    const PublicRoute = () => {
        if(isAuthenticated()) {
            return <Navigate to="/" replace />
        }
        return <Outlet/>
    }
    return (
        <Routes>
            <Route element={<PublicRoute/>}>
               
                <Route path="/register" element={<RegisterComponent />} />
                <Route path="/login" element={<LoginComponent />} />
               
            </Route>
            <Route element={<ProtectedRoute/>}>
                <Route path="/" element={<HomeComponent />} />
                <Route path="/tasks" element={<TasksComponent />} />
                <Route path="/projects" element={<ProjectsComponent />} />
                <Route path="/calendar" element={<CalendarComponent />} />
                <Route path="/project-detail/:id" element={<ProjectDetailComponent />} />
                <Route path="/workspace-members" element={<WorkspaceMembersComponent />} />
            </Route>
        </Routes>
    );
}

export default AppRouter;