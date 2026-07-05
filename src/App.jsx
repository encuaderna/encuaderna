import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProtectedRoute from '@/components/ProtectedRoute';
import useAppPreferences from '@/hooks/useAppPreferences';

import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import Welcome from '@/pages/Welcome';
import DemoView from '@/pages/DemoView';
import Onboarding from '@/pages/Onboarding';

import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import BookForm from '@/pages/BookForm';
import BookDetail from '@/pages/BookDetail';
import BookEdit from '@/pages/BookEdit';
import Materials from '@/pages/Materials';
import Statistics from '@/pages/Statistics';
import Dashboard from '@/pages/Dashboard';
import Techniques from '@/pages/Techniques';
import PublicGallery from '@/pages/PublicGallery';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();
  const { prefs, isLoading: isLoadingPrefs } = useAppPreferences();

  if (isLoadingPublicSettings || isLoadingAuth || isLoadingPrefs) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  // Show welcome page on first visit
  if (!prefs.welcomeShown) {
    return <Welcome />;
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/demo" element={<DemoView />} />
      <Route path="/onboarding" element={<Onboarding />} />
      
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" state={{ fromProtected: true }} replace />} />}>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/books/new" element={<BookForm />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/books/:id/edit" element={<BookEdit />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/techniques" element={<Techniques />} />
        </Route>
      </Route>
      
      <Route path="/gallery/:id" element={<PublicGallery />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App