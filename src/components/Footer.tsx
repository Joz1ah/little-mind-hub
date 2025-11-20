import { motion } from 'framer-motion';
import { Heart, Youtube, Facebook, Instagram, Twitter, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube', color: 'hover:bg-red-500' },
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram', color: 'hover:bg-pink-500' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter', color: 'hover:bg-blue-400' },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-light-blue/20 via-soft-yellow/10 to-soft-peach/20 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 mt-20">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-button-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-soft-peach/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="text-4xl">🎓</div>
              <h3 className="text-3xl font-bold gradient-text">LittleMindHub</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
              Making learning fun and accessible for every child! Join thousands of families who trust us for their children's educational journey.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  className={`w-11 h-11 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-md hover:text-white transition-all ${social.color}`}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            {/* Contact Info */}
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>hello@littlemindhub.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-button-blue rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-button-blue hover:translate-x-1 inline-block transition-all">Home</Link></li>
              <li><Link to="/learning-materials" className="text-gray-600 dark:text-gray-400 hover:text-button-blue hover:translate-x-1 inline-block transition-all">Learning Materials</Link></li>
              <li><Link to="/maps" className="text-gray-600 dark:text-gray-400 hover:text-button-blue hover:translate-x-1 inline-block transition-all">Find Centers</Link></li>
              <li><Link to="/academy" className="text-gray-600 dark:text-gray-400 hover:text-button-blue hover:translate-x-1 inline-block transition-all">Academy</Link></li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-button-blue rounded-full" />
              Resources
            </h4>
            <ul className="space-y-3">
              <li><a href="#videos" className="text-gray-600 dark:text-gray-400 hover:text-button-blue hover:translate-x-1 inline-block transition-all">Learning Videos</a></li>
              <li><a href="#channels" className="text-gray-600 dark:text-gray-400 hover:text-button-blue hover:translate-x-1 inline-block transition-all">YouTube Channels</a></li>
              <li><a href="#about" className="text-gray-600 dark:text-gray-400 hover:text-button-blue hover:translate-x-1 inline-block transition-all">About Us</a></li>
              <li><a href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-button-blue hover:translate-x-1 inline-block transition-all">Contact</a></li>
            </ul>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-effect rounded-3xl p-8 mb-8"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-2xl font-bold mb-2">Stay Updated! 📬</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Subscribe to our newsletter for new content, tips, and exclusive resources.
            </p>
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-5 py-3 rounded-full glass-effect border-2 border-transparent focus:border-button-blue focus:outline-none transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-button-blue hover:bg-button-hover text-white rounded-full font-semibold shadow-lg transition-all flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom */}
        <div className="border-t border-gray-300 dark:border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2 text-sm">
              Made with <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> for children everywhere
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              © {currentYear} LittleMindHub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
