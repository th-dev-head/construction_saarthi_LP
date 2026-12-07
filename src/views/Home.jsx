"use client";
import React, { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SuccessModal from "../components/common/SuccessModal";
import FAQ from "../components/home/FAQ";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import Impact from "../components/home/Impact";
import HowItWorks from "../components/home/HowItWorks";
import DownloadApp from "../components/home/DownloadApp";
import Waitlist from "../components/home/Waitlist";
import HomeResourcesTools from "../components/home/HomeResourcesTools";
import SEOHead from "../components/common/SEOHead";
import { captureUTMParameters } from "../utils/utm";
import usePageTracking from "../usePageTracking";
import { trackEvent } from "../utils/pixel";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submittedEmail, setSubmittedEmail] = useState("");
  usePageTracking();
  const [submittedPhone, setSubmittedPhone] = useState("");

  useEffect(() => {
    captureUTMParameters();
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_FORMSPRE_URL || "", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        trackEvent('CompleteRegistration');
        setSubmittedEmail(formData.email);
        setSubmittedPhone(formData.phone);
        setIsModalOpen(true);
        // Reset form data after successful submission
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        // Handle submission error (optional)
        console.error("Form submission failed");
        alert("Failed to send message. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "ConstructionSaarthi",
        url: "https://www.constructionsaarthi.com/",
        parentOrganization: {
          "@type": "Organization",
          name: "TechifyHouse",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9737321120",
          email: "contact@constructionsaarthi.com",
          contactType: "customer support",
        },
      },
      {
        "@type": "WebSite",
        name: "ConstructionSaarthi",
        url: "https://www.constructionsaarthi.com/",
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEOHead
        title="ConstructionSaarthi | Construction Management & Free Calculators"
        description="Manage construction sites smarter with ConstructionSaarthi. Explore free concrete, steel, brick, plaster, and cost calculators plus practical construction guides."
        canonicalPath="/"
        structuredData={homeStructuredData}
      />
      <Header />

      <main className="flex-grow">
        <Hero scrollToSection={scrollToSection} />
        <Features />
        <Impact />
        <HowItWorks />
        <HomeResourcesTools />
        <DownloadApp />
        <FAQ />
        <Waitlist
          formData={formData}
          setFormData={setFormData}
          handleFormSubmit={handleFormSubmit}
        />
      </main>

      <Footer />
      <SuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        email={submittedEmail}
        phone={submittedPhone}
      />
    </div>
  );
};

export default Home;
