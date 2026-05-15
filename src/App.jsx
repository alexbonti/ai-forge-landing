import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ForWhoSection from './components/ForWhoSection'
import CourseSection from './components/CourseSection'
import WhyUsSection from './components/WhyUsSection'
import StoriesSection from './components/StoriesSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-svh bg-white">
      <Navbar />
      <HeroSection />
      <ForWhoSection />
      <WhyUsSection />
      <CourseSection />
      <StoriesSection />
      <CTASection />
      <Footer />
    </div>
  )
}

export default App
