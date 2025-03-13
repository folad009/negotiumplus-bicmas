import DefaultFooter from "./(main)/_component/DefaultFooter";
import DefaultHeader from "./(main)/_component/DefaultHeader";
import HeroSection from "./(main)/_component/HeroSection";
import StatsSection from "./(main)/_component/StatsSection";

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
