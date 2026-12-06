import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { portfolioData } from "../data/portfolioData";
import * as Icons from "./icons/TechIcons";

const SkillCard = ({ skill, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // 아이콘 컴포넌트 가져오기
  const IconComponent = Icons[skill.icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      className="group"
    >
      <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-400 flex flex-col items-center gap-3 h-full">
        {/* 아이콘 */}
        <div className="w-16 h-16 group-hover:scale-110 transition-transform duration-300">
          {IconComponent ? (
            <IconComponent />
          ) : (
            <div className="w-full h-full bg-gray-200 rounded-lg" />
          )}
        </div>

        {/* 스킬 이름 */}
        <h3 className="font-bold text-gray-900 text-center text-sm">
          {skill.name}
        </h3>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // 카테고리별로 스킬 그룹화
  const groupedSkills = portfolioData.skills.reduce((acc, skill) => {
    const category = skill.category || "Other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900">
            Skills
          </h2>
          <p className="text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            2018년부터 실무와 사이드 프로젝트에서 사용한 기술 스택
          </p>

          {/* 카테고리별 스킬 */}
          {Object.entries(groupedSkills).map(
            ([category, skills], categoryIndex) => (
              <div key={category} className="mb-12 last:mb-0">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  className="mb-6"
                >
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                    <span className="w-1 h-8 bg-blue-600 rounded-full"></span>
                    {category}
                    <span className="text-sm font-normal text-gray-500">
                      ({skills.length})
                    </span>
                  </h3>
                </motion.div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {skills.map((skill, index) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      index={categoryIndex * 10 + index}
                    />
                  ))}
                </div>
              </div>
            )
          )}

        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
