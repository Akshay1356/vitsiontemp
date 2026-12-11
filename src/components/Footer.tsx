import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, Mail, MapPin, Phone, Linkedin, ClapperboardIcon } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CINEMA_EASE, DURATION_SECTION, VIEWPORT_ONCE } from '@/lib/motion';

const Footer = () => {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <footer className="w-full bg-[#0A0A0A] border-t border-[var(--border-hairline)] pt-16 pb-10 z-40 relative text-[#F2EEE8]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: DURATION_SECTION, ease: CINEMA_EASE }}
                className="max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20"
            >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[var(--border-hairline)]">
                    {/* Brand Section */}
                    <div className="md:col-span-6 space-y-5">
                        <Link to="/" className="inline-flex items-center gap-3 group">
                            <img
                                src="/vitsion%20white.webp"
                                alt="Vitsion Logo"
                                className="w-10 h-10 object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-250"
                            />
                            <div className="flex flex-col leading-none">
                                <span className="text-lg font-extrabold tracking-[0.24em] text-[#F2EEE8] uppercase">
                                    VITSION
                                </span>
                                <span className="text-[9px] font-medium tracking-[0.28em] text-[#B5AFA6] uppercase mt-1">
                                    VIT CHENNAI
                                </span>
                            </div>
                        </Link>

                        <p className="text-sm text-[#B5AFA6] max-w-md leading-relaxed font-light">
                            VITSION Movie Makers Club is the official filmmaking community of VIT Chennai, bringing students together to explore storytelling, create films through hands-on projects, host workshops, collaborate creatively, and foster a vibrant campus cinema culture.
                        </p>

                        <div className="flex gap-2.5 pt-1">
                            <SocialLink label="Instagram" href="https://www.instagram.com/vitsionmoviemakers/" icon={<Instagram size={16} />} />
                            <SocialLink label="Letterboxd" href="https://letterboxd.com/vitsion/" icon={<ClapperboardIcon size={16} />} />
                            <SocialLink label="YouTube" href="https://www.youtube.com/@VITSIONMovieMakers" icon={<Youtube size={16} />} />
                            <SocialLink label="LinkedIn" href="https://www.linkedin.com/company/vitsionmoviemakersclub/" icon={<Linkedin size={16} />} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="md:col-span-3">
                        <div className="flex items-center gap-2 mb-5">
                            <span className="w-4 h-[2px] bg-[#B92A2A]" />
                            <h3 className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#F2EEE8]">
                                EXPLORE
                            </h3>
                        </div>
                        <ul className="space-y-3">
                            <FooterLink to="/events">Events</FooterLink>
                            <FooterLink to="/films">Films</FooterLink>
                            <FooterLink to="/gallery">Gallery</FooterLink>
                            <FooterLink to="/team">Team</FooterLink>
                            <FooterLink to="/globus">Globus</FooterLink>
                            <FooterLink to="/contact">Contact</FooterLink>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="md:col-span-3">
                        <div className="flex items-center gap-2 mb-5">
                            <span className="w-4 h-[2px] bg-[#B92A2A]" />
                            <h3 className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#F2EEE8]">
                                CONTACT
                            </h3>
                        </div>
                        <ul className="space-y-4 text-sm text-[#B5AFA6] font-light">
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="mt-1 text-[#B92A2A] shrink-0" />
                                <span>VIT University,<br />Chennai, Tamil Nadu</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-[#B92A2A] shrink-0" />
                                <a
                                    href="mailto:vitsionmoviemakers@gmail.com"
                                    className="hover:text-[#F2EEE8] transition-colors duration-250 break-all"
                                >
                                    vitsionmoviemakers@gmail.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-[#B92A2A] shrink-0" />
                                <span>+91 98841 44646</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#B5AFA6]/70 tracking-wider">
                    <p
                        className="select-none"
                        onDoubleClick={() => {
                            if (location.pathname === '/contact') {
                                sessionStorage.setItem('admin_access_unlocked', 'true');
                                navigate('/admin');
                            }
                        }}
                    >
                        © {new Date().getFullYear()} VITSION. All rights reserved.
                    </p>
                    <p className="uppercase text-[10px] tracking-[0.24em] text-[#B5AFA6]/60">
                        THE FILM CLUB OF VIT CHENNAI
                    </p>
                </div>
            </motion.div>
        </footer>
    );
};

const SocialLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="w-9 h-9 bg-[#141414] border border-[var(--border-hairline-strong)] flex items-center justify-center text-[#B5AFA6] hover:bg-[#B92A2A]/15 hover:text-[#F2EEE8] hover:border-[#B92A2A] transition-colors duration-250"
    >
        {icon}
    </a>
);

const FooterLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <li>
        <Link
            to={to}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm text-[#B5AFA6] hover:text-[#F2EEE8] transition-colors duration-250 inline-flex items-center gap-2.5 group"
        >
            <span className="w-1.5 h-[1px] bg-[#B92A2A]/60 group-hover:w-3 group-hover:bg-[#B92A2A] transition-all duration-250" />
            <span>{children}</span>
        </Link>
    </li>
);

export default Footer;
