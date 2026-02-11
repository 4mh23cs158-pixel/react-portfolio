import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const Resume = () => {
    const experiences = [
        {
            type: 'work',
            title: 'Senior Full Stack Developer',
            company: 'Tech Solutions Inc.',
            period: '2023 - Present',
            description: 'Leading the development of large-scale web applications using React and Node.js. Optimized performance by 40%.'
        },
        {
            type: 'work',
            title: 'UI/UX Designer',
            company: 'Creative Studio',
            period: '2021 - 2023',
            description: 'Designed and implemented intuitive user interfaces for mobile and web. Worked closely with product managers.'
        },
        {
            type: 'education',
            title: 'Bachelor of Computer Science',
            company: 'Digital University',
            period: '2017 - 2021',
            description: 'Focused on software engineering principles and data structures. Graduated with honors.'
        }
    ];

    return (
        <section id="resume" className="py-24 px-6 md:px-12 lg:px-24 bg-[#0a0a0a]">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional <span className="neon-text">History</span></h2>
                    <p className="text-[var(--text-dim)]">Mapping my path through the world of technology.</p>
                </div>

                <div className="relative border-l-2 border-gray-800 ml-4 md:ml-0 md:left-1/2">
                    {experiences.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className={`relative mb-12 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:left-1/2'}`}
                        >
                            <div className="absolute top-0 w-8 h-8 bg-[var(--bg-dark)] border-2 border-[var(--neon-blue)] rounded-full -left-[17px] md:left-auto md:right-[-17px] flex items-center justify-center z-10"
                                style={idx % 2 !== 0 ? { left: '-17px' } : {}}>
                                {item.type === 'work' ? <Briefcase size={14} className="text-[var(--neon-blue)]" /> : <GraduationCap size={14} className="text-[var(--neon-blue)]" />}
                            </div>

                            <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--glass-border)] hover:border-[var(--neon-purple)] transition-all">
                                <span className="text-[var(--neon-blue)] text-sm font-bold block mb-2">{item.period}</span>
                                <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                                <h4 className="text-sm font-semibold text-[var(--text-dim)] mb-4">{item.company}</h4>
                                <p className="text-sm text-[var(--text-dim)] leading-relaxed">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Resume;
