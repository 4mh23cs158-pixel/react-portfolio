import { motion } from 'framer-motion';
import { Code, Database, Layout, Smartphone, Terminal, Globe } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Frontend Development',
            icon: <Layout className="text-[var(--neon-blue)]" />,
            skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
        },
        {
            title: 'Backend Development',
            icon: <Server className="text-[var(--neon-purple)]" />,
            skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'GraphQL']
        },
        {
            title: 'Mobile & Tools',
            icon: <Smartphone className="text-yellow-400" />,
            skills: ['React Native', 'Git', 'Docker', 'AWS', 'Figma']
        }
    ];

    return (
        <section id="skills" className="py-24 px-6 md:px-12 bg-[#0d0d0d] relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical <span className="neon-text">Arsenal</span></h2>
                    <p className="text-[var(--text-dim)] max-w-xl mx-auto">Mastering modern tools to build the future of the web.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--glass-border)] hover:border-[var(--neon-blue)] transition-all group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[var(--glass-bg)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {category.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-white">{category.title}</h3>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 rounded-md bg-[var(--glass-bg)] text-sm font-medium border border-[var(--glass-border)] text-[var(--text-dim)] hover:text-white hover:border-[var(--neon-blue)] transition-all cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Helper component for Server icon since Lucide import might be tricky in one go if I missed it
const Server = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
);

export default Skills;
