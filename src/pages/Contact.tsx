import React, { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { toast } from "sonner";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { vitsionBrand } from "@/lib/vitsionData";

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

  return (
    <div className="min-h-screen w-full bg-cinema-canvas text-cinema-ink relative overflow-x-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <main className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24 space-y-20">
        <EditorialPageHeader
          eyebrow="CONNECT WITH US"
          title="LET'S MAKE SOMETHING."
          subtitle="For filmmaking queries, collaborations, or general questions, connect with us through any of our official channels."
          metaRight="VIT CHENNAI"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Column: Minimalist Bottom-Border Studio Form */}
          <RevealSection className="lg:col-span-7 space-y-10">
            <SectionHeader index="01 /" label="SEND A MESSAGE" />

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-cinema-gold"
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
                    className="editorial-input-minimal"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-cinema-gold"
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
                    className="editorial-input-minimal"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-cinema-gold"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  required
                  rows={4}
                  className="editorial-input-minimal resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-cinema-muted font-light">
                  Direct inquiries go straight to the VITSION production desk.
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  className="editorial-btn-primary py-3.5 px-8 disabled:opacity-50 group shrink-0"
                >
                  <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-250" />
                  <span>{loading ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </RevealSection>

          {/* Right Column: Hairline-Ruled Official Channels & Campus Desk */}
          <RevealSection delay={0.1} className="lg:col-span-5 space-y-10">
            <SectionHeader index="02 /" label="OFFICIAL CHANNELS" />

            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {vitsionBrand.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5 px-2 hover:bg-cinema-purple/12 transition-colors duration-250"
                >
                  <div>
                    <span className="block text-[9px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                      {s.label}
                    </span>
                    <span className="text-sm text-cinema-ink mt-0.5 block">
                      {s.handle}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-cinema-muted group-hover:text-cinema-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250" />
                </a>
              ))}

              <a
                href={`mailto:${vitsionBrand.email}`}
                className="group flex items-center justify-between gap-4 py-5 px-2 hover:bg-cinema-purple/12 transition-colors duration-250"
              >
                <div>
                  <span className="block text-[9px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                    Email
                  </span>
                  <span className="text-sm text-cinema-ink mt-0.5 block break-all">
                    {vitsionBrand.email}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-cinema-muted group-hover:text-cinema-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250" />
              </a>
            </div>

            <div className="space-y-2 text-xs text-cinema-muted font-light pt-2">
              <p className="uppercase tracking-[0.22em] text-cinema-violet font-semibold text-[10px]">
                CAMPUS DESK
              </p>
              <p className="text-cinema-ink/85">{vitsionBrand.address}</p>
              <p className="tabular-nums">{vitsionBrand.phone}</p>
            </div>
          </RevealSection>
        </div>
      </main>
    </div>
  );
};

export default Contact;
