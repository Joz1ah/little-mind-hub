import { motion } from 'framer-motion';
import { ExternalLink, Youtube, Sparkles, ArrowLeft } from 'lucide-react';
import { projects } from '../data/portfolio';
import { useState } from 'react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  isFlipped: boolean;
  onFlip: () => void;
}

const ProjectCard = ({ project, isFlipped, onFlip }: ProjectCardProps) => {
  return (
    <div className="relative h-[600px] perspective-1000">
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of Card */}
        <div
          className="absolute w-full h-full backface-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="glass-effect rounded-3xl overflow-hidden hover:shadow-2xl transition-all h-full flex flex-col">
            <div className="relative h-56 overflow-hidden bg-gradient-to-br from-light-blue/20 to-soft-yellow/20">
              <motion.div
                className="absolute inset-0 bg-button-blue opacity-0 hover:opacity-10 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center text-6xl">
                {project.featured && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-4 right-4 bg-button-blue text-white p-2 rounded-full"
                  >
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                )}
                <span className="opacity-20">🚀</span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-2xl font-bold mb-2 hover:gradient-text transition-all">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.slice(0, 3).map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-semibold glass-effect rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.slice(0, 4).map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs bg-gradient-to-r from-light-blue/10 to-soft-yellow/10 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-700 mt-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onFlip}
                  className="flex-1 px-4 py-2 bg-button-blue hover:bg-button-hover text-white rounded-full font-semibold text-sm shadow-md transition-all"
                >
                  View Details
                </motion.button>
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 glass-effect rounded-full hover:shadow-lg transition-shadow"
                >
                  <Youtube className="w-5 h-5 text-red-600" />
                </motion.a>
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 glass-effect rounded-full hover:shadow-lg transition-shadow"
                >
                  <ExternalLink className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        {/* Back of Card */}
        <div
          className="absolute w-full h-full backface-hidden"
          style={{ 
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)"
          }}
        >
          <div className="glass-effect rounded-3xl p-6 h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-bold gradient-text pr-4">
                {project.title}
              </h3>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onFlip}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex-shrink-0"
              >
                <ArrowLeft className="w-6 h-6" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto mb-4">
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                {project.longDescription}
              </p>

              <div className="mb-4">
                <h4 className="font-semibold mb-2">Related Channels:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-gradient-to-r from-light-blue/20 to-soft-yellow/20 rounded-full text-sm font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Tags:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 glass-effect rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-4 py-3 bg-button-blue hover:bg-button-hover text-white rounded-full font-semibold text-center shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-5 h-5" />
                Watch Video
              </motion.a>
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-4 py-3 glass-effect rounded-full font-semibold text-center hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
              >
                <Youtube className="w-5 h-5 text-red-600" />
                Channel
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = filter === 'featured' 
    ? projects.filter(p => p.featured)
    : projects;

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

  const handleFlip = (projectId: string) => {
    setFlippedCards(prev => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  return (
    <section id="videos" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-light-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-soft-yellow/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Learning <span className="gradient-text">Videos</span> 📹
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            Explore our collection of fun and educational videos from the best children's channels! 
            Perfect for curious little minds.
          </p>

          <div className="flex justify-center gap-4 mb-8">
            {['all', 'featured'].map((filterType) => (
              <motion.button
                key={filterType}
                onClick={() => {
                  setFilter(filterType as 'all' | 'featured');
                  setShowAll(false);
                  setFlippedCards({});
                }}
                className={`px-6 py-2 rounded-full font-semibold transition-all capitalize shadow-md ${
                  filter === filterType
                    ? 'bg-button-blue text-white'
                    : 'glass-effect hover:scale-105'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filterType}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectCard 
                project={project}
                isFlipped={!!flippedCards[project.id]}
                onFlip={() => handleFlip(project.id)}
              />
            </motion.div>
          ))}
        </div>

        {filteredProjects.length > 3 && (
          <div className="text-center">
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-button-blue hover:bg-button-hover text-white rounded-full font-semibold shadow-lg transition-all"
            >
              {showAll ? 'Show Less' : `View All ${filteredProjects.length} Videos`}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
