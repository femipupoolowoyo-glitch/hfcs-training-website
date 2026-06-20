import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import FreeCoursesPage from './pages/FreeCoursesPage';
import CorporateTrainingPage from './pages/CorporateTrainingPage';
import SelfPacedCoursesPage from './pages/SelfPacedCoursesPage';
import FacilitatorsPage from './pages/FacilitatorsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/free-courses" element={<FreeCoursesPage />} />
          <Route path="/corporate-training" element={<CorporateTrainingPage />} />
          <Route path="/self-paced-courses" element={<SelfPacedCoursesPage />} />
          <Route path="/facilitators" element={<FacilitatorsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
