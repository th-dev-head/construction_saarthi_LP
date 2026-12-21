"use client";
import React, { useState } from "react";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SEOHead from "../components/common/SEOHead";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import CustomSelect from "../components/common/CustomSelect";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
    consent: false,
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email address, and message.",
      });
      return;
    }

    if (!formData.consent) {
      setStatus({
        type: "error",
        message: "Please accept the privacy notice before submitting.",
      });
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_FORMSPRE_URL || "";
    if (!endpoint) {
      setStatus({
        type: "error",
        message:
          "Online form submission is currently unavailable. Please email us directly at contact@constructionsaarthi.com.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          message:
            "Thank you for reaching out. Your message has been sent to our team.",
        });
        setFormData({
          name: "",
          email: "",
          subject: "General Inquiry",
          message: "",
          consent: false,
        });
      } else {
        setStatus({
          type: "error",
          message:
            "Unable to submit your message right now. Please email contact@constructionsaarthi.com.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "A network error occurred. Please try again or email contact@constructionsaarthi.com.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEOHead
        title="Contact Us | ConstructionSaarthi"
        description="Get in touch with the ConstructionSaarthi team at TechifyHouse for product support, feedback on our calculators, or content inquiries."
        canonicalPath="/contact-us"
      />
      <Header />

      <main className="flex-grow py-10 px-4 lg:px-14 2xl:px-[260px]">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Details */}
            <div className="lg:col-span-2 bg-[#F9F6F3] rounded-2xl border border-[#E9E2D8] p-6 sm:p-8 space-y-6 h-fit">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9E2D8] rounded-full text-xs font-medium text-[#2D2D2D]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B02E0C]" />
                  Get in Touch
                </div>
                <h1 className="text-3xl font-bold text-[#060C12]">
                  Contact Us
                </h1>
                <p className="text-sm text-[#5F5F5F] leading-relaxed">
                  Have a question about ConstructionSaarthi, want to report an
                  issue in a calculator or guide, or need product support? Reach
                  out using the details below.
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#2D2D2D] border-t border-[#E9E2D8] pt-5">
                <div>
                  <p className="font-semibold text-[#060C12]">Operating Company</p>
                  <p className="text-[#5F5F5F]">TechifyHouse</p>
                </div>
                <div>
                  <p className="font-semibold text-[#060C12]">Office Address</p>
                  <p className="text-[#5F5F5F]">
                    241, Royal Square, VIP Circle, Uttran, Surat, Gujarat 394105,
                    India
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#060C12]">Support Email</p>
                  <a
                    href="mailto:contact@constructionsaarthi.com"
                    className="text-[#B02E0C] hover:underline"
                  >
                    contact@constructionsaarthi.com
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-[#060C12]">Phone</p>
                  <a
                    href="tel:+919737321120"
                    className="text-[#B02E0C] hover:underline"
                  >
                    +91 9737321120
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-[#060C12]">Support Hours</p>
                  <p className="text-[#5F5F5F]">
                    Monday to Saturday, 10:00 AM – 6:30 PM IST
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-[#5F5F5F] border-t border-[#E9E2D8] pt-5 leading-relaxed">
                <p className="font-semibold text-sm text-[#060C12]">
                  Common Reasons to Reach Out
                </p>
                <p>
                  <strong className="text-[#2D2D2D]">Calculator Feedback:</strong>{" "}
                  Need a specific brick size, regional unit (brass, m³, sq. ft.),
                  or custom concrete grade added? Let us know.
                </p>
                <p>
                  <strong className="text-[#2D2D2D]">Site Demo & Early Access:</strong>{" "}
                  Contractors and builders managing multiple sites can request a
                  live walkthrough of our project tracking tools.
                </p>
                <p>
                  <strong className="text-[#2D2D2D]">Technical Corrections:</strong>{" "}
                  Civil engineers and educators can connect with our editorial
                  team for formula or IS-code suggestions.
                </p>
                <p className="pt-1 italic">
                  We aim to respond to all emails and form submissions within 24
                  business hours.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 bg-white rounded-2xl border border-[#E9E2D8] p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#060C12] mb-2">
                Send a Message
              </h2>
              <p className="text-sm text-[#5F5F5F] mb-6">
                Fill out the form below and our team will review your inquiry.
              </p>

              {status.message && (
                <div
                  role="alert"
                  className={`mb-5 rounded-xl p-4 text-sm ${
                    status.type === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#2D2D2D] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-[#D8D0C5] px-4 py-2.5 text-sm text-[#060C12] focus:outline-none focus:border-[#B02E0C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#2D2D2D] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#D8D0C5] px-4 py-2.5 text-sm text-[#060C12] focus:outline-none focus:border-[#B02E0C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#2D2D2D] mb-1.5"
                  >
                    Subject
                  </label>
                  <CustomSelect
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    options={[
                      { value: "General Inquiry", label: "General Inquiry" },
                      {
                        value: "Product Support",
                        label: "ConstructionSaarthi App Support",
                      },
                      {
                        value: "Calculator or Article Feedback",
                        label: "Calculator or Article Feedback",
                      },
                      { value: "Privacy or Legal", label: "Privacy or Legal" },
                    ]}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#2D2D2D] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="How can we help you?"
                    className="w-full rounded-xl border border-[#D8D0C5] px-4 py-2.5 text-sm text-[#060C12] focus:outline-none focus:border-[#B02E0C]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#5F5F5F] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) =>
                      setFormData({ ...formData, consent: e.target.checked })
                    }
                    className="mt-0.5 accent-[#B02E0C]"
                  />
                  <span>
                    I consent to ConstructionSaarthi processing my inquiry in
                    accordance with the{" "}
                    <Link
                      href="/privacy-policy"
                      className="text-[#B02E0C] hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactUs;
