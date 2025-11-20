import { motion } from 'framer-motion';
import { Heart, Star, Users, BookOpen } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every resource is carefully curated to ensure quality and safety for your children.'
    },
    {
      icon: Star,
      title: 'Educational Excellence',
      description: 'Content aligned with early childhood development milestones and learning goals.'
    },
    {
      icon: Users,
      title: 'Community Trusted',
      description: 'Join thousands of parents who trust LittleMindHub for their children\'s learning journey.'
    },
    {
      icon: BookOpen,
      title: 'Diverse Content',
      description: 'From songs to science, math to music - we cover all areas of early learning.'
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-light dark:bg-gradient-dark opacity-20" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            About <span className="gradient-text">LittleMindHub</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We believe that learning should be an adventure filled with joy, wonder, and discovery. 
            Our mission is to provide children with engaging educational content that makes learning fun!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-effect rounded-2xl p-6 hover:shadow-2xl transition-all"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 bg-gradient-button rounded-full flex items-center justify-center mb-4 mx-auto"
              >
                <feature.icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold mb-3 text-center">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
