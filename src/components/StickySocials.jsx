import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';

const StickySocials = () => {
    const socials = [
        { icon: <Github size={20} />, href: 'https://github.com', color: '#333' },
        { icon: <Linkedin size={20} />, href: 'https://linkedin.com', color: '#0077b5' },
        { icon: <Mail size={20} />, href: 'mailto:snigdha@example.com', color: '#ea4335' },
        { icon: <MessageCircle size={20} />, href: 'https://wa.me/1234567890', color: '#25d366' },
    ];

    return (
        <div className="fixed left-6 bottom-0 z-40 hidden lg:flex flex-col items-center gap-6">
            {socials.map((social, index) => (
                <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ y: -5, color: 'var(--neon-blue)' }}
                    className="text-[var(--text-dim)] transition-all"
                >
                    {social.icon}
                </motion.a>
            ))}
            <motion.div
                initial={{ height: 0 }}
                animate={{ height: 100 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="w-[1px] bg-gray-700"
            />
        </div>
    );
};

export default StickySocials;
