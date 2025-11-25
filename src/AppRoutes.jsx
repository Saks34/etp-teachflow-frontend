import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './features/auth/Login';
import RegisterInstitution from './features/auth/RegisterInstitution';
import Dashboard from './features/dashboard/Dashboard';
import LiveClassPlayer from './features/classroom/LiveClassPlayer';
import TaskBoard from './features/tasks/TaskBoard';
import ProtectedRoute from './components/ProtectedRoute';
import Unauthorized from './components/Unauthorized';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterInstitution />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Protected Routes */}
            <Route
                path="/"
                element={<Login />}
            />
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'INSTITUTION_ADMIN', 'TEACHER', 'STUDENT', 'PARENT']}>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/classroom"
                element={
                    <ProtectedRoute allowedRoles={['TEACHER', 'STUDENT']}>
                        <LiveClassPlayer />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/tasks"
                element={
                    <ProtectedRoute allowedRoles={['TEACHER', 'STUDENT']}>
                        <TaskBoard />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default AppRoutes;
