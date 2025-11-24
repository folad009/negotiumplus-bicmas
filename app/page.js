import DefaultFooter from "../components/DefaultFooter";
import DefaultHeader from "../components/DefaultHeader";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";

export default function Home() {
  return (
    <>
        <DefaultHeader />
        <HeroSection />
        <StatsSection />
        <DefaultFooter />
    </>
  )
}
