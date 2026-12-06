import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { portfolioData } from "../data/portfolioData";

const InfoCard = ({ icon, title, subtitle, meta, delay, inView }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.5, delay }}
    className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-200 hover:border-blue-300"
  >
    <div className="flex items-start gap-4">
      <div className="text-4xl flex-shrink-0">{icon}</div>
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-gray-900 mb-2 text-lg">{title}</h4>
        <p className="text-sm text-gray-600 mb-1">{subtitle}</p>
        {meta && <p className="text-xs text-gray-500">{meta}</p>}
      </div>
    </div>
  </motion.div>
);

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { education, certifications, languages } = portfolioData;

  const groups = [
    {
      title: "Education",
      cards: education.map((edu) => ({
        icon: "🎓",
        title: edu.school,
        subtitle: edu.major,
        meta: edu.period,
      })),
    },
    {
      title: "Certifications",
      cards: certifications.map((cert) => ({
        icon: "📜",
        title: cert.name,
        subtitle: cert.issuer,
        meta: cert.date,
      })),
    },
    {
      title: "Languages",
      cards: languages.map((lang) => ({
        icon: "🌐",
        title: lang.name,
        subtitle: lang.level,
      })),
    },
  ];

  return (
    <section id="education" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto space-y-12"
        >
          {groups.map((group, groupIndex) => (
            <div key={group.title}>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
                {group.title}
              </h3>
              <div
                className={`grid grid-cols-1 gap-6 ${
                  group.cards.length > 1 ? "md:grid-cols-2" : ""
                }`}
              >
                {group.cards.map((card, cardIndex) => (
                  <InfoCard
                    key={card.title}
                    {...card}
                    inView={inView}
                    delay={0.5 + groupIndex * 0.1 + cardIndex * 0.05}
                  />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
