import { motion } from 'framer-motion';
import { Download, Rocket } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen pt-24 flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[var(--neon-blue)] opacity-5 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--neon-purple)] opacity-5 blur-[150px] rounded-full"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="z-10"
            >
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="px-4 py-1.5 rounded-full glass-morphism text-sm font-semibold mb-6 inline-block border border-[var(--glass-border)]"
                >
                    Welcome to my portfolio
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
                >
                    I'm <span className="neon-text">Snigdha K P</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg md:text-xl text-[var(--text-dim)] max-w-2xl mb-10"
                >
                    Crafting futuristic digital experiences with code and design.
                    Full-stack developer blending performance with stunning aesthetics.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 210, 255, 0.4)' }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-2 px-8 py-4 bg-[var(--neon-blue)] text-black font-bold rounded-xl"
                    >
                        Hire Me <Rocket size={20} />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05, background: 'var(--glass-bg)' }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-2 px-8 py-4 border border-[var(--glass-border)] text-white font-bold rounded-xl glass-morphism"
                    >
                        Download Resume <Download size={20} />
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Floating Elements for futuristic feel */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-1 h-12 rounded-full glass-morphism relative">
                    <motion.div
                        animate={{ top: ['0%', '70%', '0%'] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute left-0 w-full h-1/3 bg-[var(--neon-blue)] rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
