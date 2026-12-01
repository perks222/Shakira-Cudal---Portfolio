import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Resume from './pages/Resume.jsx'
import Internship from './pages/Internship.jsx'
import AcademicWork from './pages/AcademicWork.jsx'
import Reflections from './pages/Reflections.jsx'
import Experiential from './pages/Experiential.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="resume" element={<Resume />} />
        <Route path="internship" element={<Internship />} />
        <Route path="academic-work" element={<AcademicWork />} />
        <Route path="reflections" element={<Reflections />} />
        <Route path="experiential" element={<Experiential />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
