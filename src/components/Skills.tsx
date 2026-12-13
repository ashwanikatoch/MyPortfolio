import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SlidersHorizontal } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  AnimatedAssociatedText,
  AnimatedHeadingLine,
  HeadingTriggerRow,
  useHeadingInteraction,
} from './InteractiveHeading';

type SkillGroup = {
  id: string;
  title: string;
  number: string;
  items: string[];
};

const DEFAULT_TOOLS_AND_ANALYTICS = ['Microsoft Excel', 'Power BI', 'Tableau'];
const DEFAULT_POWER_SKILLS = [
  'Team Coordination',
  'Leadership',
  'Problem Solving',
  'Strategic Thinking',
  'Adaptability',
  'Time Management',
];

function buildSkillsCategories(
  extraTools: string[] = [],
  extraPowerSkills: string[] = []
): SkillGroup[] {
  const mergeUnique = (base: string[], extras: string[]) => {
    const merged = [...base];
    extras.forEach((item) => {
      if (
        item &&
        !merged.some((existing) => existing.toLowerCase() === item.toLowerCase())
      ) {
        merged.push(item);
      }
    });
    return merged;
  };

  return [
    {
      id: 'tools-and-analytics',
      number: '01',
      title: 'TOOLS AND ANALYTICS',
      items: mergeUnique(DEFAULT_TOOLS_AND_ANALYTICS, extraTools),
    },
    {
      id: 'power-skills',
      number: '02',
      title: 'POWER SKILLS',
      items: mergeUnique(DEFAULT_POWER_SKILLS, extraPowerSkills),
    },
  ];
}

export default function Skills() {
  const [categories, setCategories] = useState<SkillGroup[]>(() =>
    buildSkillsCategories()
  );
  const { active, activationCount, triggerProps } = useHeadingInteraction();

  useEffect(() => {
    async function loadSkills() {
      try {
        const snapshot = await getDocs(collection(db, 'skills'));

        if (snapshot.empty) return;

        const toolsItems: string[] = [];
        const powerItems: string[] = [];

        snapshot.docs.forEach((document) => {
          const data = document.data();
          const name = String(data.name ?? '').trim();
          const rawCategory = String(
            data.category ?? data['category '] ?? ''
          )
            .trim()
            .toLowerCase();

          if (!name) return;

          // Completely exclude Core Areas and Others
          if (
            rawCategory === 'core areas' ||
            rawCategory === 'other' ||
            rawCategory === 'others'
          ) {
            return;
          }

          if (
            rawCategory.includes('tool') ||
            rawCategory.includes('analytic')
          ) {
            toolsItems.push(name);
          } else if (rawCategory.includes('power')) {
            powerItems.push(name);
          }
        });

        setCategories(buildSkillsCategories(toolsItems, powerItems));
      } catch (error) {
        console.error('Skills loading failed:', error);
      }
    }

    loadSkills();
  }, []);

  return (
    <section id="skills" className="border-b border-[#171717] bg-[#EAE6DC]/55">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#171717]">
          <div>
            <HeadingTriggerRow
              icon={SlidersHorizontal}
              label={PORTFOLIO_DATA.skills.sectionLabel}
              active={active}
              triggerProps={triggerProps}
            />

            <h2 className="font-display uppercase leading-[0.88] tracking-tight text-[clamp(3.25rem,6.5vw,5.75rem)] text-[#171717]">
              <AnimatedHeadingLine active={active} shiftX={6}>
                TOOLS &
              </AnimatedHeadingLine>
              <AnimatedHeadingLine
                active={active}
                shiftX={12}
                delay={0.04}
                className="block text-[#D52E2E]"
              >
                SKILLS.
              </AnimatedHeadingLine>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#171717]">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`py-10 sm:py-12 ${
                idx % 2 === 0
                  ? 'md:pr-10 md:border-r md:border-[#171717]/25 border-b md:border-b-0 border-[#171717]/25'
                  : 'md:pl-10'
              } flex flex-col justify-between gap-6`}
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono-label text-xs tracking-[0.18em] text-[#D52E2E] font-semibold">
                    {cat.number}
                  </span>

                  <span className="font-mono-label text-[10px] tracking-[0.16em] text-[#52504A] uppercase">
                    DISCIPLINE
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl tracking-wide uppercase text-[#171717]">
                  <AnimatedHeadingLine
                    active={active}
                    shiftX={8}
                    delay={idx * 0.04}
                  >
                    {cat.title}
                  </AnimatedHeadingLine>
                </h3>

                <AnimatedAssociatedText
                  active={active}
                  activationCount={activationCount}
                >
                  <ul className="pt-2 space-y-2.5 border-t border-[#D6D1C4]">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 py-1 text-[15px] text-[#171717]"
                      >
                        <span className="w-1.5 h-1.5 bg-[#D52E2E] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </AnimatedAssociatedText>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}