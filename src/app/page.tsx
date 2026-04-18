"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Metrics",
          id: "metrics",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="GrowthTech"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Scale Your Business with Expert Growth Strategies"
      description="We build, optimize, and scale digital products for high-growth tech enterprises. Partner with the best to dominate your market."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "c1",
          imageSrc: "http://img.b2bpic.net/free-photo/back-view-young-business-man-talking-phone-sitting-his-office-diagrams-monitor_482257-34736.jpg",
          imageAlt: "Dashboard overview",
        },
        {
          id: "c2",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-low-poly-plexus-design-shallow-depth-field-modern-communication_1048-12682.jpg",
          imageAlt: "Global connection",
        },
        {
          id: "c3",
          imageSrc: "http://img.b2bpic.net/free-photo/background-with-printed-circuit-board-concept-modern-technologies_169016-61390.jpg",
          imageAlt: "Innovation geometric",
        },
        {
          id: "c4",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-home-setup-desk-filled-with-documents-financial-reports_482257-100068.jpg",
          imageAlt: "Collaborative office",
        },
        {
          id: "c5",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-pattern-colored-pencils-purple-background_141793-11933.jpg",
          imageAlt: "Growth trends",
        },
        {
          id: "c6",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-futuristic-technologies_23-2151941515.jpg",
          imageAlt: "AI automation",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Driving Exponential Growth Through Tech"
      description="Our agency specializes in accelerating business velocity. We combine advanced AI-driven strategies with human-centric design to ensure your business outperforms the competition."
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-women-working-together_23-2149871312.jpg"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Advanced Analytics",
          description: "Leverage real-time data to make smarter business decisions daily.",
          imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-flat-design-api-illustration_23-2149379500.jpg",
        },
        {
          title: "Enterprise Security",
          description: "Ensure your scaling efforts remain protected with high-grade security protocols.",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-health-security-data-protection-concept_84443-83688.jpg",
        },
        {
          title: "Scalable Cloud Infra",
          description: "Built for limitless potential, our cloud solutions grow with your user base.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-drawing-bulb-gears_1134-465.jpg",
        },
      ]}
      title="Why Choose GrowthTech"
      description="Comprehensive tools and expertise to transform your operational potential into massive results."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "500%",
          description: "Average revenue growth",
        },
        {
          id: "m2",
          value: "2.5M",
          description: "Users acquired monthly",
        },
        {
          id: "m3",
          value: "99.9%",
          description: "Platform uptime maintained",
        },
      ]}
      title="Measurable Results"
      description="We don't just promise results; we quantify them. Our impact is trackable across every digital touchpoint."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="one-large-left-three-stacked-right"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "CEO",
          company: "TechInnovate",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/glasses-smiling-arm-horizontal-front_1262-2739.jpg",
        },
        {
          id: "2",
          name: "James Chen",
          role: "Head of Product",
          company: "GrowthPad",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mid-adult-manager-talking-with-his-team-about-business-statistics-while-showing-them-graphic-data-pie-chat-meeting-office_637285-288.jpg",
        },
        {
          id: "3",
          name: "Elena Rossi",
          role: "CTO",
          company: "SyncStream",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/system-administrator-data-center-using-notebook_482257-116168.jpg",
        },
        {
          id: "4",
          name: "Marcus Thorne",
          role: "Marketing Director",
          company: "BrandLift",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-businesswoman-holding-tablet_74855-2024.jpg",
        },
        {
          id: "5",
          name: "Anita Gupta",
          role: "Ops Manager",
          company: "ScaleUp Inc",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/thoughtful-gaze-bearded-man_482257-98427.jpg",
        },
      ]}
      title="Client Success Stories"
      description="Hear from the leaders who trusted us with their scaling journeys."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Microsoft",
        "Google",
        "Amazon",
        "Tesla",
        "Nvidia",
        "Meta",
        "Salesforce",
      ]}
      title="Trusted by Industry Leaders"
      description="Collaborating with high-growth organizations worldwide to redefine industry standards."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "How long until results are visible?",
          content: "Results typically emerge within the first 30-60 days of strategy implementation.",
        },
        {
          id: "faq2",
          title: "Can you handle enterprise projects?",
          content: "Absolutely, our infrastructure is built specifically for enterprise-level demands.",
        },
        {
          id: "faq3",
          title: "Do you work with startups?",
          content: "Yes, we have specialized packages tailored for high-growth potential startups.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Get clarity on how our business growth solutions can serve your specific needs."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-static",
      }}
      text="Ready to scale your business? Let's talk strategy."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@growth.tech",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Support",
              href: "#",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="GrowthTech"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
