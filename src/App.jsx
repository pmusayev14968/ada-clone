import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import HomePage from "./pages/HomePage";
import ProgramsPage from "./pages/ProgramsPage";
import ProgramDetailPage from "./pages/ProgramDetailPage";
import NewsPage from "./pages/NewsPage";
import NewsDetailPage from "./pages/NewsDetailPage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import AdmissionsPage from "./pages/AdmissionsPage";
import AboutPage from "./pages/AboutPage";
import AboutDetailPage from "./pages/AboutDetailPage";
import FacultiesPage from "./pages/FacultiesPage";
import FacultyDetailPage from "./pages/FacultyDetailPage";
import AdminWrapper from "./components/admin/AdminWrapper";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ResourceList from "./pages/admin/ResourceList";
import ResourceCreate from "./pages/admin/ResourceCreate";
import ResourceEdit from "./pages/admin/ResourceEdit";

function NotFound() {
  return <h1>404 — Page Not Found</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* Programs */}
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/programs/:id" element={<ProgramDetailPage />} />

          {/* News */}
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />

          {/* Events */}
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />

          {/* Admissions */}
          <Route path="/admissions" element={<AdmissionsPage />} />

          {/* About + subpages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/:id" element={<AboutDetailPage />} />

          {/* Faculties + details */}
          <Route path="/faculties" element={<FacultiesPage />} />
          <Route path="/faculties/:slug" element={<FacultyDetailPage />} />

          {/* Admin Panel */}
          <Route path="/admin" element={<AdminWrapper />}>
            <Route index element={<AdminDashboard />} />
            <Route path=":resource" element={<ResourceList />} />
            <Route path=":resource/new" element={<ResourceCreate />} />
            <Route path=":resource/:id/edit" element={<ResourceEdit />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
