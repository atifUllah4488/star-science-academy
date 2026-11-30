import { useEffect } from 'react';
import { Routes, Route, BrowserRouter as Router, useLocation } from 'react-router-dom';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import LearnMore from '../pages/LearnMore/LearnMore';
import ExploreCourses from '../pages/ExploreCourses/ExploreCourses';
import DepartmentOverview from '../pages/Departments/DepartmentOverview';
import FacultyExcellence from '../pages/Faculty/FacultyExcellence';
import SupportDesk from '../pages/Support/SupportDesk';
import Contact from '../pages/ContactUs/Contact';
import BlogList from '../pages/Blog/BlogList';
import BlogDetail from '../pages/Blog/BlogDetail';
import AdminDashboard from '../pages/Admin/AdminDashboard';
import Login from '../pages/Admin/Login';
import Register from '../pages/Admin/Register';
import ProtectedRoute from '../components/Auth/ProtectedRoute';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
};

const RevealObserver = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      const revealItems = document.querySelectorAll('.reveal');

      if (!revealItems.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.14 }
      );

      revealItems.forEach((item) => observer.observe(item));

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
};

const AppRoutes = () => {
  return (
    <Router>
        <ScrollToTop />
        <RevealObserver />
        <Routes>
            <Route path="/" element={<Home key="home" />} />
            <Route path="/about" element={<About key="about" />} />
            <Route path="/learn-more" element={<LearnMore key="learn-more" />} />
            <Route path="/explore-courses" element={<ExploreCourses key="explore-courses" />} />
            <Route path="/departments" element={<DepartmentOverview key="departments" />} />
            <Route path="/faculty-excellence" element={<FacultyExcellence key="faculty-excellence" />} />
            <Route path="/support-desk" element={<SupportDesk key="support-desk" />} />
            <Route path="/contact" element={<Contact key="contact" />} />
            <Route path="/blog" element={<BlogList key="blog" />} />
            <Route path="/blog/:title" element={<BlogDetail key="blog-detail" />} />
            <Route path="/admin/login" element={<Login key="admin-login" />} />
            <Route path="/admin/register" element={<Register key="admin-register" />} />
            <Route path="/admin/dashboard" element={
              <ProtectedRoute>
                <AdminDashboard key="admin-dashboard" />
              </ProtectedRoute>
            } />
        </Routes>
    </Router>
  )
}

export default AppRoutes