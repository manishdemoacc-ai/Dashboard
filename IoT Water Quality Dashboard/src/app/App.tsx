import { ThemeProvider } from "@/app/components/ThemeProvider";
import { Navbar } from "@/app/components/Navbar";
import { HeroSection } from "@/app/components/HeroSection";
import { LiveDashboard } from "@/app/components/LiveDashboard";
import { TimeSeriesCharts } from "@/app/components/TimeSeriesCharts";
import { PollutantClassification } from "@/app/components/PollutantClassification";
import { AlertsPanel } from "@/app/components/AlertsPanel";
import { FeaturesSection } from "@/app/components/FeaturesSection";
import { Footer } from "@/app/components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <LiveDashboard />
          <TimeSeriesCharts />
          <PollutantClassification />
          <AlertsPanel />
          <FeaturesSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
