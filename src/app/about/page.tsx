import PageBanner from "@/components/PageBanner";
import AboutCompanySection from "@/components/AboutCompanySection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" breadcrumb="About Us" />
      <AboutCompanySection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <BlogSection />
    </>
  );
}
