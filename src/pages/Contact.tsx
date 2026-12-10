
import React, { useState } from "react";

import { Instagram, Linkedin, Youtube, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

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
        <div className="min-h-screen w-full overflow-y-auto md:h-screen md:overflow-hidden bg-[#0a0a0aff] text-white font-sans selection:bg-white/20 flex flex-col items-center justify-center relative">

            <main className="container mx-auto px-6 pt-28 pb-12 md:py-0 relative z-10 w-full max-w-6xl flex-grow flex flex-col justify-center">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Get in Touch */}
                    <div className="space-y-8 animate-fade-in-up">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Get in Touch</h1>
                            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                                For filmmaking queries, collaborations, or general questions, connect with
                                us through any of our official channels.
                            </p>
                        </div>

                        <div className="space-y-6 pt-4">
                            <a
                                href="https://www.instagram.com/vitsionmoviemakers"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 text-xl text-gray-300 group transition-colors hover:text-[#E1306C]"
                            >
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-[#E1306C]/10 transition-colors">
                                    <Instagram className="w-6 h-6" />
                                </div>
                                <span>Instagram</span>
                            </a>

                            <a
                                href="https://www.linkedin.com/company/vitsionmoviemakersclub/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 text-xl text-gray-300 group transition-colors hover:text-[#0077b5]"
                            >
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-[#0077b5]/10 transition-colors">
                                    <Linkedin className="w-6 h-6" />
                                </div>
                                <span>LinkedIn</span>
                            </a>

                            <a
                                href="http://www.youtube.com/@VITSIONMovieMakers"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 text-xl text-gray-300 group transition-colors hover:text-[#FF0000]"
                            >
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-[#FF0000]/10 transition-colors">
                                    <Youtube className="w-6 h-6" />
                                </div>
                                <span>YouTube</span>
                            </a>

                            <a
                                href="mailto:vitsionmoviemakers@gmail.com"
                                className="flex items-center gap-4 text-lg text-gray-300 group transition-colors hover:text-[#FBBF24]"
                            >
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-[#FBBF24]/10 transition-colors shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <span className="break-all text-sm md:text-xl">vitsionmoviemakers@gmail.com</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Need Help?</h2>
                            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-sm">
                                Have a specific question or need assistance? Fill out the form
                                below and we'll get back to you soon.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                            <div className="space-y-1.5">
                                <label htmlFor="name" className="text-xs font-medium text-gray-300 ml-1">Your Name</label>
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your name"
                                    required
                                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 h-12 rounded-xl focus:border-white/30 focus:ring-0 transition-colors text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="email" className="text-xs font-medium text-gray-300 ml-1">Your Email</label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 h-12 rounded-xl focus:border-white/30 focus:ring-0 transition-colors text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="message" className="text-xs font-medium text-gray-300 ml-1">Message</label>
                                <Textarea
                                    id="message"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="How can we help you?"
                                    required
                                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 min-h-[120px] rounded-xl focus:border-white/30 focus:ring-0 resize-none transition-colors text-sm"
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full h-12 bg-white text-black hover:bg-gray-200 text-base font-medium rounded-xl transition-colors mt-2"
                            >
                                {loading ? "Sending..." : "Send Message"}
                                {!loading && <Send className="w-4 h-4 ml-2" />}
                            </Button>
                        </form>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default Contact;
