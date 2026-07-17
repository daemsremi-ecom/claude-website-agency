import Hero from './components/Hero'
import LogoBar from './components/LogoBar'
import ExplainerSection from './components/ExplainerSection'
import SecondSection from './components/SecondSection'
import StickyCTA from './components/StickyCTA'
import ProblemSection from './components/ProblemSection'
import AgentsSection from './components/AgentsSection'
import HowItWorksSection from './components/HowItWorksSection'
import TeamDaySection from './components/TeamDaySection'
import ResultsSection from './components/ResultsSection'
import FounderSection from './components/FounderSection'
import PricingSection from './components/PricingSection'
import FAQSection from './components/FAQSection'
import FinalCTA from './components/FinalCTA'
import TaskDemoSection from './components/TaskDemoSection'
import LeadModal from './components/LeadModal'
import Footer from './components/Footer'

function App() {
  return (
    <main className="min-h-screen bg-[#F2E9E6]">
      <Hero />
      <LogoBar />
      <ExplainerSection />
      <SecondSection />
      <ProblemSection />
      <AgentsSection />
      <HowItWorksSection />
      <TeamDaySection />
      <ResultsSection />
      <FounderSection />
      <PricingSection />
      <FAQSection />
      <FinalCTA />
      <TaskDemoSection />
      <Footer />
      <StickyCTA />
      <LeadModal />
    </main>
  )
}

export default App
