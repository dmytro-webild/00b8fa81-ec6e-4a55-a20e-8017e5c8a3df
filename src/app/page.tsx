"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLarge"
        background="grid"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Posh Boutique"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "gradient-bars",
      }}
      logoText="Posh Boutique"
      description="Your premier destination for curated fashion in Kottivakkam. Discover elegant designs for every occasion, women-owned and community-focused."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
        {
          text: "Visit Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-woman-black-dress-sits-before-wall-books-christmas-decor_8353-8829.jpg?_wi=1"
      imageAlt="Inside our boutique"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Welcome to ",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/happy-caucasian-fair-haired-woman-standing-near-rack-with-dresses-clothes-store-looking-camera-smiling-boutique-customer-shop-assistant-concept_74855-11778.jpg",
          alt: "Boutique Owner",
        },
        {
          type: "text",
          content: " Posh Boutique, a woman-owned fashion space in Chennai committed to style and elegance.",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Posh",
          name: "Silk Elegance Dress",
          price: "₹3,500",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-female-customer-holding-hanger-with-dress-looking-cloth-smiling-medium-shot-fashion-store-retail-concept_74855-11785.jpg",
        },
        {
          id: "p2",
          brand: "Posh",
          name: "Classic Linen Blouse",
          price: "₹2,200",
          rating: 4,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/trendy-top-design-mockup-presented-wooden-hanger_460848-14024.jpg",
        },
        {
          id: "p3",
          brand: "Posh",
          name: "Signature Handbag",
          price: "₹4,800",
          rating: 5,
          reviewCount: "22",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-floral-dress-with-paper-bag_23-2147688402.jpg",
        },
        {
          id: "p4",
          brand: "Posh",
          name: "Gold Pendant",
          price: "₹1,500",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/bust-showcase-jewelry-display-necklace-pendant-jewelry-lifestyle-fashion-accessories-mockup_460848-14332.jpg",
        },
        {
          id: "p5",
          brand: "Posh",
          name: "Designer Silk Scarf",
          price: "₹950",
          rating: 4,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/donuts-with-eyes-wooden-box_23-2148332760.jpg",
        },
        {
          id: "p6",
          brand: "Posh",
          name: "Chic Leather Sandals",
          price: "₹2,900",
          rating: 5,
          reviewCount: "19",
          imageSrc: "http://img.b2bpic.net/free-photo/girly-composition-monstera-plant_23-2148229243.jpg",
        },
      ]}
      title="Our Collection"
      description="Hand-picked garments that define modern style."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "In-Store Shopping",
          description: "Browse our curated collection in person at Kottivakkam.",
          tag: "Convenience",
          imageSrc: "http://img.b2bpic.net/free-photo/pregnant-woman-standing-with-daughter-by-window_1303-12895.jpg",
          imageAlt: "Pregnant woman standing with daughter by the window",
        },
        {
          id: "f2",
          title: "In-Store Pickup",
          description: "Order online and collect at your convenience.",
          tag: "Easy",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-black-dress-sits-before-wall-books-christmas-decor_8353-8829.jpg?_wi=2",
          imageAlt: "Pregnant woman standing with daughter by the window",
        },
        {
          id: "f3",
          title: "Delivery",
          description: "Get your favorite styles delivered right to your doorstep.",
          tag: "Service",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-caucasian-fair-haired-woman-standing-near-rack-with-dresses-clothes-store-looking-camera-smiling-boutique-customer-shop-assistant-concept_74855-11778.jpg",
          imageAlt: "Pregnant woman standing with daughter by the window",
        },
      ]}
      title="Our Services"
      description="Experience shopping at our boutique with our personalized services."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Ananya R.",
          handle: "@ananya",
          testimonial: "Amazing collection and lovely service!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-women-repair-sale-shop_23-2150746317.jpg",
        },
        {
          id: "t2",
          name: "Meera K.",
          handle: "@meera",
          testimonial: "My favorite boutique in Chennai.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-happy-woman-using-cell-phone-shopping-center_23-2148101723.jpg",
        },
        {
          id: "t3",
          name: "Priya S.",
          handle: "@priya",
          testimonial: "Great quality and very helpful staff.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-shopping_23-2149241331.jpg",
        },
        {
          id: "t4",
          name: "Divya N.",
          handle: "@divya",
          testimonial: "The best shopping experience ever.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-climbing-escalator-holding-shopping-bag_23-2148339193.jpg",
        },
        {
          id: "t5",
          name: "Sneha V.",
          handle: "@sneha",
          testimonial: "Absolutely love the trendy designs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-looking-through-stores-window_329181-20476.jpg",
        },
      ]}
      showRating={true}
      title="What Our Customers Say"
      description="Join our community of happy customers."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "4.2",
          title: "Google Rating",
          items: [
            "421 Reviews",
            "Verified",
          ],
        },
        {
          id: "m2",
          value: "100%",
          title: "Customer Satisfaction",
          items: [
            "High Quality",
            "Community Owned",
          ],
        },
        {
          id: "m3",
          value: "200+",
          title: "Happy Clients",
          items: [
            "Fashion Forward",
            "Chennai Local",
          ],
        },
      ]}
      title="Community Impact"
      description="Our boutique journey by the numbers."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split-description"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "What are your opening hours?",
          content: "We are open daily until 10 pm.",
        },
        {
          id: "q2",
          title: "Where are you located?",
          content: "262, East Coast Rd, Kottivakkam, Chennai, Tamil Nadu 600041.",
        },
        {
          id: "q3",
          title: "Do you offer delivery?",
          content: "Yes, we offer reliable delivery services to our customers.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/stores-blurred-makeup_1203-827.jpg"
      title="Need Help?"
      description="Frequently asked questions about our boutique."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get In Touch"
      title="Visit Posh Boutique Today"
      description="Find us at our Kottivakkam location or give us a call at 099628 79152."
      buttons={[
        {
          text: "Call Now",
          href: "tel:09962879152",
        },
        {
          text: "Get Directions",
          href: "https://maps.google.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Posh Boutique"
      copyrightText="© 2025 Posh Boutique | All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
