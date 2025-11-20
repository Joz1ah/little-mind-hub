import { motion } from 'framer-motion';
import { techStacks } from '../data/portfolio';
import { useState } from 'react';

const TechStack = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'songs', 'educational', 'stories', 'fun'];
  
  const filteredTechs = selectedCategory === 'all'
    ? techStacks
    : techStacks.filter(tech => tech.category === selectedCategory);

  return (
    <section id="channels" className="section-padding bg-white/50 dark:bg-black/50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-button-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#FFEB9C]/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            YouTube <span className="gradient-text">Channels</span> 📺
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            Discover amazing channels dedicated to children's learning and entertainment!
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold capitalize transition-all ${
                  selectedCategory === category
                    ? 'bg-button-blue text-white'
                    : 'glass-effect hover:scale-105'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredTechs.map((tech, index) => (
            <motion.a
              key={tech.name}
              href={tech.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.1, 
                rotate: [0, -5, 5, -5, 0],
                transition: { duration: 0.5 }
              }}
              className="group cursor-pointer"
            >
              <div className="glass-effect rounded-2xl p-6 hover:shadow-2xl transition-all h-full flex flex-col items-center justify-center space-y-3">
                <motion.div
                  className="text-5xl"
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {tech.icon}
                </motion.div>
                <div className="text-center">
                  <h3 className="font-bold text-sm group-hover:gradient-text transition-all">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mt-1">
                    {tech.category}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center space-x-2 glass-effect rounded-full px-6 py-3">
            <span className="text-2xl">⭐</span>
            <span className="text-gray-700 dark:text-gray-300">
              All content is <span className="font-bold gradient-text">safe, educational, and fun!</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
