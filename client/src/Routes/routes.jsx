import { createBrowserRouter } from "react-router-dom";
import App from '../App.jsx';
import { DisappearingFeatures } from '../components/About/About';
import ProductsPage from '../components/Products/ProductsPage';
import Contact from '../components/Contact/Contact';
import Products from '../components/Products/Products';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import AdminDashboard from '../components/Admin/AdminDashboard';
import AdminLogin from '../components/Admin/AdminLogin';
import ProtectedRoute from '../components/Admin/ProtectedRoute';

// Layout component for individual pages
const PageLayout = ({ children }) => (
  <div className="app">
    <Navbar />
    <main className="main-content">
      {children}
    </main>
    <Footer />
  </div>
);

// Create individual page components that use the main layout
const HomePage = () => <App />;

const AboutPage = () => (
  <PageLayout>
    <DisappearingFeatures />
  </PageLayout>
);

const ProductsPageWrapper = () => (
  <PageLayout>
    <ProductsPage />
  </PageLayout>
);

const ContactPage = () => (
  <PageLayout>
    <Contact />
  </PageLayout>
);

const AdminLoginPage = () => <AdminLogin />;
const AdminDashboardPage = () => (
  <ProtectedRoute>
    <AdminDashboard />
  </ProtectedRoute>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/products',
    element: <ProductsPageWrapper />
  },
  {
    path: '/about',
    element: <AboutPage />
  },
  {
    path: '/contact',
    element: <ContactPage />
  },
  {
    path: '/admin',
    element: <AdminLoginPage />
  },
  {
    path: '/admin/dashboard',
    element: <AdminDashboardPage />
  },
  // Catch all route - redirect to home
  {
    path: '*',
    element: <HomePage />
  }
]);

export default router;