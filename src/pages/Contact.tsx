import React, { useState } from "react";
import { Instagram, Linkedin, Youtube, Mail, Send, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import { RevealSection } from "@/components/editorial/MotionPrimitives";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        const errData = await response.json().catch(() => null);
        toast.error(errData?.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const channels = [
    {
      label: "Instagram",
      detail: "@vitsionmoviemakers",
      href: "https://www.instagram.com/vitsionmoviemakers",
      icon: Instagram,
      external: true,
    },
    {
      label: "LinkedIn",
      detail: "VITSION Movie Makers Club",
      href: "https://www.linkedin.com/company/vitsionmoviemakersclub/",
      icon: Linkedin,
      external: true,
    },
    {
      label: "YouTube",
      detail: "@VITSIONMovieMakers",
      href: "https://www.youtube.com/@VITSIONMovieMakers",
      icon: Youtube,
      external: true,
    },
    {
      label: "Email",
      detail: "vitsionmoviemakers@gmail.com",
      href: "mailto:vitsionmoviemakers@gmail.com",
      icon: Mail,
      external: false,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-[#F2EEE8] relative overflow-x-hidden">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

      <main className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24">
        <EditorialPageHeader
          eyebrow="CONNECT WITH US"
          title="GET IN TOUCH"
          subtitle="For filmmaking queries, collaborations, or general questions, connect with us through any of our official channels."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Channels */}
          <RevealSection className="lg:col-span-5 space-y-6">
            <SectionHeader label="OFFICIAL CHANNELS" />

            <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[#141414]">
              {channels.map(({ label, detail, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 p-5 hover:bg-[#1a1818] transition-colors duration-250 ease-cinema"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 bg-[#0A0A0A] border border-[var(--border-hairline)] group-hover:border-[#B92A2A] flex items-center justify-center text-[#B5AFA6] group-hover:text-[#B92A2A] transition-colors duration-250 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B5AFA6]">
                        {label}
                      </p>
                      <p className="text-sm text-[#F2EEE8] truncate mt-0.5">{detail}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#B5AFA6] group-hover:text-[#B92A2A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-250 ease-cinema" />
                </a>
              ))}
            </div>
          </RevealSection>

          {/* Right Column: Contact Form */}
          <RevealSection delay={0.08} className="lg:col-span-7 space-y-6">
            <SectionHeader label="SEND A MESSAGE" />

            <div className="bg-[#141414] border border-[var(--border-hairline)] p-6 sm:p-10 space-y-6">
              <div>
                <h2 className="font-editorial-serif text-2xl sm:text-3xl font-semibold text-[#F2EEE8]">
                  Need Help?
                </h2>
                <p className="text-sm text-[#B5AFA6] font-light leading-relaxed mt-2 max-w-lg">
                  Have a specific question or need assistance? Fill out the form below and we&apos;ll get back to you soon.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B5AFA6]"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="editorial-input"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B5AFA6]"
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="editorial-input"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B5AFA6]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    required
                    rows={5}
                    className="editorial-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="editorial-btn-primary w-full py-3.5 disabled:opacity-50 group"
                >
                  <span>{loading ? "Sending..." : "Send Message"}</span>
                  {!loading && (
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250 ease-cinema" />
                  )}
                </button>
              </form>
            </div>
          </RevealSection>
        </div>
      </main>
    </div>
  );
};

export default Contact;
