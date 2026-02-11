import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 px-6 md:px-12 lg:px-24">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative group"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative bg-[var(--bg-card)] rounded-2xl overflow-hidden border border-[var(--glass-border)] aspect-square md:aspect-video lg:aspect-square flex items-center justify-center">
                        {/* Placeholder for Profile Image */}
                        <div className="text-6xl font-bold neon-text">SKP</div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">
                        About <span className="neon-text">Me</span>
                    </h2>
                    <div className="space-y-6 text-lg text-[var(--text-dim)] leading-relaxed">
                        <p>
                            Hello! I'm <span className="text-white font-semibold">Snigdha K P</span>, a passionate Full Stack Developer and Designer located at the intersection of technology and creativity.
                        </p>
                        <p>
                            I specialize in building high-performance, responsive web applications that don't just work well but look stunning. With a deep understanding of modern frameworks and a keen eye for aesthetics, I transform ideas into seamless digital realities.
                        </p>
                        <p>
                            Beyond coding, I am constantly exploring new design trends, contributing to open-source projects, and pushing the boundaries of what's possible on the web. My goal is to create products that provide meaningful experiences for users.
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div>
                            <h4 className="text-white font-bold text-2xl">3+</h4>
                            <p className="text-sm">Years Experience</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-2xl">20+</h4>
                            <p className="text-sm">Projects Completed</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-2xl">10+</h4>
                            <p className="text-sm">Satisfied Clients</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
