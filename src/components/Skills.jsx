import { motion } from 'framer-motion';
import { SectionTitle } from './About';
import { skillsData } from '../data/portfolio';

const SkillBar = ({ name, level, delay }) => (
  <div className="mb-4 last:mb-0">
    <div className="flex justify-between items-center mb-2">
      <span className="text-sm font-medium text-slate-300">{name}</span>
      <span className="text-xs text-slate-500 font-mono">{level}%</span>
    </div>
    <div className="h-2 bg-dark-lighter rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ delay: delay, duration: 1, ease: 'easeOut' }}
        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 skill-bar"
      />
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-28 relative">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="My Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((category, catIndex) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1, duration: 0.5 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <IconComponent size={20} className="text-white" />
                  </div>
                  <h3 className="text-white font-display font-semibold text-lg">{category.category}</h3>
                </div>

                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={catIndex * 0.1 + skillIndex * 0.08}
                  />
                ))}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
