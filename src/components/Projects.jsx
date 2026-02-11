import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'Neon Nexus',
            description: 'A futuristic e-commerce platform with real-time analytics and neon UI components.',
            tags: ['React', 'NestJS', 'PostgreSQL'],
            link: '#',
            github: '#'
        },
        {
            title: 'Quantum Portal',
            description: 'Decentralized file storage system with end-to-end encryption and spatial navigation.',
            tags: ['Solidity', 'Web3.js', 'React'],
            link: '#',
            github: '#'
        },
        {
            title: 'Cyber Dashboard',
            description: 'System monitoring tool for massive datasets with interactive WebGL visualizations.',
            tags: ['Three.js', 'D3.js', 'Express'],
            link: '#',
            github: '#'
        }
    ];

    return (
        <section id="projects" className="py-24 px-6 md:px-12 bg-[var(--bg-dark)]">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="neon-text">Creations</span></h2>
                        <p className="text-[var(--text-dim)] max-w-lg">A selection of my most ambitious digital architectural works.</p>
                    </div>
                    <a href="#" className="flex items-center gap-2 text-sm font-semibold border-b border-[var(--neon-blue)] pb-1 hover:text-[var(--neon-blue)] transition-colors">
                        View All Projects <ExternalLink size={16} />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative rounded-2xl overflow-hidden bg-[var(--bg-card)] border border-[var(--glass-border)] hover:border-[var(--neon-blue)] transition-all flex flex-col h-full"
                        >
                            {/* Project Image Placeholder */}
                            <div className="aspect-video bg-[var(--glass-bg)] relative overflow-hidden flex items-center justify-center">
                                <div className="text-4xl font-black text-gray-800 group-hover:text-[var(--neon-blue)] transition-colors duration-500">{project.title.charAt(0)}</div>
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] to-transparent opacity-60"></div>
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-white group-hover:text-[var(--neon-blue)] transition-colors">{project.title}</h3>
                                    <div className="flex gap-4">
                                        <a href={project.github} className="text-[var(--text-dim)] hover:text-white"><Github size={18} /></a>
                                        <a href={project.link} className="text-[var(--text-dim)] hover:text-white"><ExternalLink size={18} /></a>
                                    </div>
                                </div>
                                <p className="text-[var(--text-dim)] text-sm mb-6 flex-grow">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-[var(--glass-bg)] rounded text-[var(--neon-blue)]">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
