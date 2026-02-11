import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 px-6 md:px-12 bg-[#0a0a0a] relative overflow-hidden">
            {/* Decorative Blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--neon-purple)] opacity-5 blur-[120px] rounded-full"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's <span className="neon-text">Connect</span></h2>
                    <p className="text-[var(--text-dim)] max-w-xl mx-auto">Have a project in mind or just want to say hi? My inbox is always open.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-xl bg-[var(--glass-bg)] flex items-center justify-center text-[var(--neon-blue)] shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-white">Email</h4>
                                <p className="text-[var(--text-dim)]">snigdha.kp@example.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-xl bg-[var(--glass-bg)] flex items-center justify-center text-[var(--neon-purple)] shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-white">Phone</h4>
                                <p className="text-[var(--text-dim)]">+1 (555) 000-0000</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-xl bg-[var(--glass-bg)] flex items-center justify-center text-yellow-400 shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-white">Location</h4>
                                <p className="text-[var(--text-dim)]">San Francisco, CA (Remote Friendly)</p>
                            </div>
                        </div>

                        <div className="pt-8">
                            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#121212] to-[#0a0a0a] border border-[var(--glass-border)]">
                                <h4 className="text-xl font-bold text-white mb-2">Available for projects</h4>
                                <p className="text-sm text-[var(--text-dim)]">Currently accepting new freelance opportunities and full-time roles.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-[var(--text-dim)] ml-1">Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full px-5 py-4 rounded-xl bg-[var(--bg-card)] border border-[var(--glass-border)] focus:border-[var(--neon-blue)] focus:outline-none transition-colors"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-[var(--text-dim)] ml-1">Email</label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full px-5 py-4 rounded-xl bg-[var(--bg-card)] border border-[var(--glass-border)] focus:border-[var(--neon-blue)] focus:outline-none transition-colors"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-[var(--text-dim)] ml-1">Subject</label>
                            <input
                                type="text"
                                placeholder="Product Inquiry"
                                className="w-full px-5 py-4 rounded-xl bg-[var(--bg-card)] border border-[var(--glass-border)] focus:border-[var(--neon-blue)] focus:outline-none transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-[var(--text-dim)] ml-1">Message</label>
                            <textarea
                                rows="5"
                                placeholder="How can I help you?"
                                className="w-full px-5 py-4 rounded-xl bg-[var(--bg-card)] border border-[var(--glass-border)] focus:border-[var(--neon-blue)] focus:outline-none transition-colors resize-none"
                            ></textarea>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0, 210, 255, 0.3)' }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-4 bg-[var(--neon-blue)] text-black font-bold rounded-xl flex items-center justify-center gap-2"
                        >
                            Send Message <Send size={20} />
                        </motion.button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
