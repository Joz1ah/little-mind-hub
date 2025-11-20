import { motion } from 'framer-motion';
import { Download, BookOpen, Star } from 'lucide-react';
import { learningMaterials } from '../data/portfolio';
import { useState } from 'react';

const LearningMaterialsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const categories = ['all', ...Array.from(new Set(learningMaterials.map(m => m.category)))];
  
  const filteredMaterials = selectedCategory === 'all'
    ? learningMaterials
    : learningMaterials.filter(m => m.category === selectedCategory);

  return (
    <div className="min-h-screen pt-32 pb-20 section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-6">
            Learning <span className="gradient-text">Materials</span> 📚
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Download free educational materials, workbooks, and activities for your children!
          </p>
        </motion.div>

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

        {/* Materials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMaterials.map((material, index) => (
            <motion.div
              key={material.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-effect rounded-2xl overflow-hidden hover:shadow-2xl transition-all group"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#ADD8E6]/20 to-[#FFEB9C]/20">
                <img 
                  src={material.imageUrl} 
                  alt={material.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-3 py-1 bg-button-blue text-white text-xs font-bold rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  {material.difficulty}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-gradient-to-r from-[#ADD8E6]/20 to-[#FFEB9C]/20 rounded-full text-xs font-semibold">
                    {material.category}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {material.ageGroup}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-all">
                  {material.title}
                </h3>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {material.description}
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-4 py-2 bg-button-blue text-white rounded-full font-semibold hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 glass-effect rounded-3xl p-8 text-center"
        >
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-button-blue" />
          <h3 className="text-2xl font-bold mb-4">Need More Resources?</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            New materials are added regularly! Subscribe to our newsletter to get notified when new content is available.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LearningMaterialsPage;
