"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCatalog from '@/components/ecommerce/productCatalog/ProductCatalog';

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

  <div id="shop-catalog" data-section="shop-catalog">
      <ProductCatalog
      layout="page"
      products={[
        {
          id: "p1",
          name: "Campus Hoodie",
          price: "₦8,500",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-with-perfect-natural-makeup-brown-big-lips-casual-sweater-green-wall-student-glasses-notebooks-holding-mobile-phone_343596-6891.jpg",
        },
        {
          id: "p2",
          name: "Wireless Earbuds",
          price: "₦12,000",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/young-asian-businesswomen-using-mobile-phone-receiving-purchase-order-checking-product-stock-work-home-office_7861-2851.jpg",
        },
        {
          id: "p3",
          name: "Student Planner",
          price: "₦3,500",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-pretty-female-student-wearing-back-bag-stretching-out-mobile-phone-camera-isolated-green-background-with-copy-space_141793-32063.jpg",
        },
        {
          id: "p4",
          name: "Mobile Powerbank",
          price: "₦15,000",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/international-friends-slap-hands-street_197531-5902.jpg",
        },
        {
          id: "p5",
          name: "Gourmet Snacks",
          price: "₦1,200",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-african-female-with-latex-gloves-facemask-paying-with-credit-card-shop_181624-45048.jpg",
        },
        {
          id: "p6",
          name: "Stationery Kit",
          price: "₦2,500",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/group-graphic-designers-cheering-together_1170-1083.jpg",
        },
      ]}
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Community Stats"
      tag="Marketplace"
      metrics={[
        {
          id: "ms1",
          value: "500+",
          description: "New items weekly",
        },
        {
          id: "ms2",
          value: "4.8/5",
          description: "Average Rating",
        },
      ]}
      metricsAnimation="slide-up"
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
