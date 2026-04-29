"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TeamCardSix from '@/components/sections/team/TeamCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="medium"
        background="noise"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Shop",
          id: "/shop",
        },
        {
          name: "Vendor Signup",
          id: "/signup",
        },
        {
          name: "About",
          id: "/about",
        },
      ]}
      brandName="Campus CEOs"
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Mission"
      tag="About Us"
      metrics={[
        {
          id: "ab1",
          value: "Empower",
          description: "Student entrepreneurs",
        },
        {
          id: "ab2",
          value: "Connect",
          description: "Campus economies",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardSix
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Our Founders"
      description="Dedicated students solving campus problems."
      members={[
        {
          id: "team1",
          name: "Alice T.",
          role: "CEO",
          imageSrc: "http://img.b2bpic.net/free-photo/multiethnic-women-with-tablet-kitchen_23-2147764572.jpg",
        },
        {
          id: "team2",
          name: "Bob D.",
          role: "CTO",
          imageSrc: "http://img.b2bpic.net/free-photo/horizontal-shot-attractive-dark-skinned-male-manager-does-work-portable-laptop-computer-has-thoughtful-focused-serious_273609-3461.jpg",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Campus CEOs"
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "Shop",
              href: "/shop",
            },
            {
              label: "Become a Vendor",
              href: "/signup",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "/about",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
