import { motion } from 'framer-motion';
import { Award, Trophy, Star, Medal } from 'lucide-react';

const Achievements = () => {
    const awards = [
        {
            icon: <Trophy className="text-yellow-400" size={32} />,
            title: 'Global Hackathon Winner',
            year: '2024',
            description: 'Won 1st place among 500+ teams in the Sustainable Tech Hackathon.'
        },
        {
            icon: <Award className="text-[var(--neon-blue)]" size={32} />,
            title: 'Best UI Design Award',
            year: '2023',
            description: 'Recognized for exceptional interface design at the Annual Web Summit.'
        },
        {
            icon: <Star className="text-[var(--neon-purple)]" size={32} />,
            title: 'Open Source Contributor',
            year: '2022',
            description: 'Top contributor for major UI library used by thousands of developers.'
        },
        {
            icon: <Medal className="text-orange-400" size={32} />,
            title: 'Academic Excellence',
            year: '2021',
            description: 'Gold medalist for outstanding academic performance in Computer Science.'
        }
    ];

    return (
        <section id="achievements" className="py-24 px-6 md:px-12 bg-[var(--bg-card)]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Milestones & <span className="neon-text">Awards</span></h2>
                    <p className="text-[var(--text-dim)]">Celebrating achievements and industry recognition.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {awards.map((award, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="p-8 rounded-3xl bg-[var(--bg-dark)] border border-[var(--glass-border)] flex flex-col items-center text-center group"
                        >
                            <div className="mb-6 p-4 rounded-2xl bg-[var(--glass-bg)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all">
                                {award.icon}
                            </div>
                            <span className="text-[var(--neon-blue)] text-xs font-bold uppercase tracking-widest mb-2">{award.year}</span>
                            <h3 className="text-lg font-bold text-white mb-3">{award.title}</h3>
                            <p className="text-sm text-[var(--text-dim)]">{award.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
