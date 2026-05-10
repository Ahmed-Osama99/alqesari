import HeroSection from "../components/home/HeroSection";
import FilterBar from "../components/home/FilterBar";
import FeaturedProducts from "../components/home/FeaturedProducts";
import HowItWorks from "../components/home/HowItWorks";
import InstallationService from "../components/home/InstallationService";
import TestimonialsSlider from "../components/home/TestimonialsSlider";
import ServiceAreaMap from "../components/home/ServiceAreaMap";
import CTABanner from "../components/home/CTABanner";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FilterBar />
      <FeaturedProducts />
      <HowItWorks />
      <InstallationService />
      <TestimonialsSlider />
      <ServiceAreaMap />
      <CTABanner />
    </div>
  );
};

export default Home;
