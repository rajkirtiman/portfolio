import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import { SectionTitle } from './About';
import { educationData, achievementsData } from '../data/portfolio';

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Education"
          subtitle="My academic journey"
        />

        {/* Education Timeline */}
        <div className="max-w-3xl mx-auto mb-20">
          {educationData.map((edu, index) => {
            const IconComponent = edu.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Timeline line */}
                <div className="absolute left-8 top-20 bottom-0 w-px bg-gradient-to-b from-blue-500/50 to-transparent hidden sm:block" />

                <div className="glass rounded-2xl p-6 md:p-8 card-hover">
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center flex-shrink-0`}>
                      <IconComponent size={28} className="text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-2">
                        {edu.degree}
                      </h3>
                      <div className="flex flex-wrap gap-4 mb-3">
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <BookOpen size={14} className="text-blue-400" />
                          <span>{edu.institution}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <MapPin size={14} className="text-purple-400" />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                          <Calendar size={12} />
                          {edu.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-green-300 bg-green-500/10 border border-green-500/20 rounded-lg">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Achievements Section */}
        <SectionTitle
          title="Achievements"
          subtitle="Milestones in my journey"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievementsData.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass rounded-2xl p-6 card-hover group text-center"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent size={24} className="text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">{achievement.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{achievement.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
