import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CINEMA_EASE, DURATION_SECTION, VIEWPORT_ONCE } from '@/lib/motion';
import Footer from './Footer';

const GlobusFooter = () => {
    const navigate = useNavigate();

    const links = [
        { name: 'Home', path: '/globus' },
        { name: 'Create', path: '/online-events' },
        { name: 'Compete', path: '/main-events' },
        { name: 'Conquer', path: '/workshop' },
    ];

    return (
        <div className="w-full relative z-10 mt-auto flex flex-col bg-[#0A0A0A]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: DURATION_SECTION, ease: CINEMA_EASE }}
                className="w-full border-t border-[var(--border-hairline)] bg-[#141414]"
            >
                <div className="max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 text-center md:text-left">
                        <button
                            type="button"
                            onClick={() => {
                                navigate('/globus');
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-2.5 group"
                        >
                            <span className="w-4 h-[2px] bg-[#B92A2A]" />
                            <span className="font-editorial-display italic font-black text-2xl tracking-[0.14em] text-[#F2EEE8] uppercase group-hover:text-[#B92A2A] transition-colors duration-250">
                                GLOBUS
                            </span>
                        </button>
                        <p className="text-[#B5AFA6] text-xs sm:text-sm leading-relaxed max-w-md font-light">
                            A global platform for innovation, collaboration, workshops, events, and networking — powered by VITSION.
                        </p>
                    </div>

                    <ul className="flex flex-wrap justify-center items-center gap-6 sm:gap-8">
                        {links.map((link) => (
                            <li key={link.name}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        navigate(link.path);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    className="text-[#B5AFA6] hover:text-[#F2EEE8] text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-250 border-b border-transparent hover:border-[#B92A2A] pb-1"
                                >
                                    {link.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </motion.div>

            <Footer />
        </div>
    );
};

export default GlobusFooter;
