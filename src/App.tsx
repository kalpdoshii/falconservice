import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import LoadingScreen from './components/common/LoadingScreen';
import ChatBot from './components/chat/ChatBot';
import { AuthProvider } from './context/AuthContext';

// Lazy loaded pages
const HomePage = lazy(() => import('./pages/HomePage'));
const ServiceListPage = lazy(() => import('./pages/ServiceListPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="services" element={<ServiceListPage />} />
              <Route path="services/:categoryId" element={<ServiceListPage />} />
              <Route path="service/:serviceId" element={<ServiceDetailPage />} />
              <Route path="booking/:serviceId" element={<BookingPage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </Suspense>
        <ChatBot />
        <Toaster position="top-center" />
      </Router>
    </AuthProvider>
  );
}

export default App;