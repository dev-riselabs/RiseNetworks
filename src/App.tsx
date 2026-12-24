import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import V2Footer from './components/layout/V2Footer'
import ScrollToTop from './components/layout/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Faq = lazy(() => import('./pages/Faq'))
const Partners = lazy(() => import('./pages/Partners'))
const WhyRise = lazy(() => import('./pages/WhyRise'))
const Programs = lazy(() => import('./pages/Programs'))
const Academy = lazy(() => import('./pages/Academy'))
const AiForEducationTownhall = lazy(() => import('./pages/AiForEducationTownhall'))
const AiForIndustriesTownhall = lazy(() => import('./pages/AiForIndustriesTownhall'))
const StrategicVision = lazy(() => import('./pages/StrategicVision'))
const Articles = lazy(() => import('./pages/Articles'))
const ArticleDetail = lazy(() => import('./pages/ArticleDetail'))
const Donate = lazy(() => import('./pages/Donate'))
const GlobalAiLeadership = lazy(() => import('./pages/GlobalAiLeadership'))
const Research = lazy(() => import('./pages/Research'))
const Events = lazy(() => import('./pages/Events'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Contact = lazy(() => import('./pages/Contact'))
const Awards = lazy(() => import('./pages/Awards'))
const Governance = lazy(() => import('./pages/Governance'))
const Photos = lazy(() => import('./pages/Photos'))
const PhotoDetail = lazy(() => import('./pages/PhotoDetail'))
const MediaReleases = lazy(() => import('./pages/MediaReleases'))
const MediaReleaseDetail = lazy(() => import('./pages/MediaReleaseDetail'))
const Videos = lazy(() => import('./pages/Videos'))
const V2Home = lazy(() => import('./pages/v2/Home'))
const V2Programs = lazy(() => import('./pages/v2/Programs'))
const V2AiForIndustries = lazy(() => import('./pages/v2/AiForIndustries'))
const V2Ai4Elections = lazy(() => import('./pages/v2/Ai4Elections'))
const V2CivixAi = lazy(() => import('./pages/v2/CivixAi'))

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}>
        <Routes>
          {/* Existing Site Routes (shared NavBar + Footer) */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/why-rise-networks" element={<WhyRise />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/governance" element={<Governance />} />
            <Route path="/townhall" element={<AiForEducationTownhall />} />
            <Route path="/ai-for-industries" element={<AiForIndustriesTownhall />} />
            <Route path="/strategic-vision" element={<StrategicVision />} />
            <Route path="/global-ai-leadership" element={<GlobalAiLeadership />} />
            <Route path="/research" element={<Research />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:id" element={<ArticleDetail />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/events" element={<Events />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/photos/:id" element={<PhotoDetail />} />
            <Route path="/media-releases" element={<MediaReleases />} />
            <Route path="/media-releases/:id" element={<MediaReleaseDetail />} />
            <Route path="/videos" element={<Videos />} />
          </Route>

          {/* Rebuilt Pages under /v2 (same NavBar + separate V2Footer) */}
          <Route path="/v2" element={<Layout footer={<V2Footer />} />}>
            <Route index element={<V2Home />} />
            <Route path="programs" element={<V2Programs />} />
            <Route path="ai-for-industries" element={<V2AiForIndustries />} />
            <Route path="ai4elections" element={<V2Ai4Elections />} />
            <Route path="civix-ai" element={<V2CivixAi />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
