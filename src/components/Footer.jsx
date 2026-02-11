import { motion } from 'framer-motion';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 px-6 md:px-12 bg-[#050505] border-t border-gray-900">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-xl font-bold neon-text">
                    Snigdha K P
                </div>

                <div className="text-[var(--text-dim)] text-sm">
                    &copy; {currentYear} Snigdha K P. All rights reserved.
                </div>

                <div className="flex gap-6">
                    <a href="#home" className="text-xs font-semibold hover:text-[var(--neon-blue)] transition-colors uppercase tracking-widest">Back to top</a>
                </div>
            </div>

            <div className="mt-12 text-center text-[10px] text-gray-800 uppercase tracking-[0.5em]">
                Designed for the future
            </div>
        </footer>
    );
};

export default Footer;
