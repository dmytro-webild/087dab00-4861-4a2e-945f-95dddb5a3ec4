"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import { CreditCard, Users, Volume2 } from "lucide-react";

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

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Sell More. Reach Thousands of Students."
      description="The premier student-to-student marketplace. Join hundreds of vendors and start scaling your business today."
      testimonials={[
        {
          name: "Sarah O.",
          handle: "@sarah_fashion",
          testimonial: "Campus CEOs doubled my orders in just two weeks!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-black-student-does-homework-cozy-coffee-shop_273609-44478.jpg?_wi=1",
        },
        {
          name: "Tunde K.",
          handle: "@tunde_tech",
          testimonial: "The best platform for student vendors to reach real buyers.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-caucasian-man-working-as-manager-retail-boutique-amazed-surprised-looking-up-pointing-with-fingers-raised-arms_839833-16852.jpg",
        },
        {
          name: "Amaka B.",
          handle: "@amaka_glow",
          testimonial: "Super easy to set up and get visibility instantly.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-with-brushes_23-2147611454.jpg",
        },
        {
          name: "John M.",
          handle: "@john_books",
          testimonial: "Connecting with campus customers has never been simpler.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smart-girl-taking-book-from-shelf_1098-1054.jpg",
        },
        {
          name: "Chidi E.",
          handle: "@chidi_prints",
          testimonial: "The reach I get across campus is unmatched.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-african-man-wearing-denim-jacket-white-t-shirt-sitting-cozy-cafe-holding-newspaper-reading-world-news_273609-1842.jpg",
        },
      ]}
      buttons={[
        {
          text: "Become a Vendor",
          href: "/signup",
        },
        {
          text: "Start Shopping",
          href: "/shop",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/women-organising-clothing-thrift-store_23-2150952341.jpg?_wi=1"
      imageAlt="Campus CEOs student community"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/glad-student-has-curly-hair-holds-notebook-uses-mobile-phone-surfing-internet-reads-ideas-project-dressed-casually-poses-outdoors_273609-55627.jpg",
          alt: "Student user avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-attractive-female-blue-shirt-dress-holding-yellow-files-using-phone-blue_140725-23908.jpg",
          alt: "Student user avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sad-young-female-student-wearing-glasses-bandana-headphones-around-neck-holding-note-pads-looking-camera-stretching-mobile-phone-out-towards-camera-isolated-olive-green-background_141793-137775.jpg",
          alt: "Student user avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-female-student-black-jacket-wearing-backpack-holding-file-copybook-using-phone-blue-wall-college-university-lessons_140725-43320.jpg",
          alt: "Student user avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-student-working-assignment_23-2149257238.jpg",
          alt: "Student user avatar",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Over 500+ Active Vendors",
        },
        {
          type: "text",
          text: "Daily Campus Deals",
        },
        {
          type: "text",
          text: "100% Secure Payments",
        },
        {
          type: "text",
          text: "Fast Campus Delivery",
        },
        {
          type: "text",
          text: "Join the Student Hub",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Massive Reach",
          description: "Get your products in front of thousands of active students.",
          icon: Users,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/online-workshop-demontration-beauty-products_259150-60059.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-vector/conversion-optimization_23-2148026993.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/women-organising-clothing-thrift-store_23-2150952341.jpg?_wi=2",
          imageAlt: "digital business growth chart",
        },
        {
          title: "Daily Promotions",
          description: "Strategic marketing in multiple campus WhatsApp groups.",
          icon: Volume2,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-57447.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-bed-with-laptop-phone_23-2148751554.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/three-young-perspective-startupers-sitting-modern-light-library-meeting-talking-about-new-project-looking-though-details-work-having-productive-day-friends-atmosphere_176420-8294.jpg",
          imageAlt: "digital business growth chart",
        },
        {
          title: "Payment Integration",
          description: "Secure, instant payments via Paystack and Flutterwave.",
          icon: CreditCard,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/selling-plant-online-woman-holding-pot-plant-using-laptop_1150-26624.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-beautician-long-haired-cute-beaitician-conducting-online-beauty-workshop_259150-60085.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-black-student-does-homework-cozy-coffee-shop_273609-44478.jpg?_wi=2",
          imageAlt: "digital business growth chart",
        },
      ]}
      title="Why Campus CEOs?"
      description="Unlock growth tools designed specifically for student entrepreneurs."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "monthly",
          badge: "Most Popular",
          price: "₦2,000",
          subtitle: "Monthly Vendor Fee",
          buttons: [
            {
              text: "Register Now",
              href: "/signup",
            },
          ],
          features: [
            "Daily Promo Access",
            "WhatsApp Orders",
            "Profile Dashboard",
            "Priority Support",
          ],
        },
      ]}
      title="Start Your Journey"
      description="Affordable access to professional growth tools."
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact"
      tag="Growing Fast"
      metrics={[
        {
          id: "m1",
          value: "1000+",
          description: "Student Vendors",
        },
        {
          id: "m2",
          value: "50,000+",
          description: "Transactions",
        },
        {
          id: "m3",
          value: "20",
          description: "Campuses Covered",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="contact-section" data-section="contact-section">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Ready to Grow?"
      description="Have questions? Chat with our team directly on WhatsApp or leave your email below."
      imageSrc="http://img.b2bpic.net/free-photo/3d-low-poly-abstract-background-with-connecting-lines-dots_1048-11673.jpg"
      mediaAnimation="slide-up"
      buttonText="Join Now"
      tag="Contact Us"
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
