"use client";

import { useState } from "react";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to submit");
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        budget: "",
        message: "",
      });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const inputClasses =
    "w-full px-4 py-3 rounded-xl bg-[var(--codevs-dark-secondary)] border border-[var(--codevs-dark-border)] text-[var(--codevs-text-primary)] placeholder:text-[var(--codevs-text-muted)] focus:border-[var(--codevs-cyan)]/50 focus:ring-1 focus:ring-[var(--codevs-cyan)]/20 focus:outline-none transition-all duration-300 text-sm";

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        badge="Contact"
        title="Let's Build"
        titleAccent="Together"
        subtitle="Ready to start your project? Tell us about your vision and we'll get back to you within 24 hours."
      />

      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Juan Dela Cruz"
                className={inputClasses}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="juan@company.com"
                className={inputClasses}
              />
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
                Company / Organization
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                placeholder="Your organization"
                className={inputClasses}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+63 9XX XXX XXXX"
                className={inputClasses}
              />
            </div>

            {/* Service */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
                Service Needed
              </label>
              <select
                value={formData.service}
                onChange={(e) =>
                  setFormData({ ...formData, service: e.target.value })
                }
                className={inputClasses}
              >
                <option value="">Select a service</option>
                <option value="web_dev">Web Development</option>
                <option value="mobile">Mobile Application</option>
                <option value="ai">AI / Machine Learning</option>
                <option value="design">UI/UX Design</option>
                <option value="cloud">Cloud & DevOps</option>
                <option value="consulting">IT Consulting</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
                Budget Range
              </label>
              <select
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: e.target.value })
                }
                className={inputClasses}
              >
                <option value="">Select budget range</option>
                <option value="below_25k">Below ₱25,000</option>
                <option value="25k_50k">₱25,000 - ₱50,000</option>
                <option value="50k_100k">₱50,000 - ₱100,000</option>
                <option value="100k_250k">₱100,000 - ₱250,000</option>
                <option value="above_250k">Above ₱250,000</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="mt-5">
            <label className="block text-sm font-medium mb-2 text-[var(--codevs-text-secondary)]">
              Project Details *
            </label>
            <textarea
              required
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Tell us about your project — goals, timeline, any specific requirements..."
              className={inputClasses + " resize-none"}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-sm bg-[var(--codevs-cyan)] text-[var(--codevs-dark)] glow-button hover:bg-[var(--codevs-cyan)]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={18} />
                Send Message
              </>
            )}
          </button>

          {/* Status messages */}
          {status === "success" && (
            <div className="mt-4 flex items-center gap-2 text-sm text-[var(--codevs-green)] bg-[var(--codevs-green)]/10 px-4 py-3 rounded-xl">
              <CheckCircle size={18} />
              Message sent successfully! We&apos;ll get back to you within 24 hours.
            </div>
          )}
          {status === "error" && (
            <div className="mt-4 flex items-center gap-2 text-sm text-[var(--codevs-red)] bg-[var(--codevs-red)]/10 px-4 py-3 rounded-xl">
              <AlertCircle size={18} />
              Something went wrong. Please try again or email us directly.
            </div>
          )}
        </form>
      </div>
    </SectionWrapper>
  );
}
