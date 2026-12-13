import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  AnimatedAssociatedText,
  AnimatedHeadingLine,
  HeadingTriggerRow,
  useHeadingInteraction,
} from './InteractiveHeading';

type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  timeline: string;
  indexLabel: string;
};

export default function Education() {
  const [items, setItems] = useState<EducationItem[]>(
    PORTFOLIO_DATA.education.items.map((item) => ({
      id: item.id,
      degree: item.degree,
      institution: item.institution,
      timeline: item.timeline ?? '',
      indexLabel: item.indexLabel,
    }))
  );
  const { active, activationCount, triggerProps } = useHeadingInteraction();

  useEffect(() => {
    async function loadEducation() {
      try {
        const snapshot = await getDocs(collection(db, 'education'));

        const priority: Record<string, number> = {
          mba: 1,
          bba: 2,
          class12: 3,
          class10: 4,
        };

        const educationItems = snapshot.docs
          .map((document) => {
            const data = document.data();

            return {
              id: document.id,
              degree: String(data.degree ?? data.Class ?? data.class ?? 'Education'),
              institution: String(data.institution ?? ''),
              timeline: String(data.year ?? data.status ?? ''),
              indexLabel: 'ACADEMIC RECORD',
            };
          })
          .sort(
            (a, b) =>
              (priority[a.id] ?? 99) - (priority[b.id] ?? 99)
          );

        if (educationItems.length > 0) {
          setItems(educationItems);
        }
      } catch (error) {
        console.error('Education loading failed:', error);
      }
    }

    loadEducation();
  }, []);

  return (
    <section id="qualifications" className="border-b border-[#171717] bg-[#EAE6DC]/55">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#171717]">
          <div className="lg:col-span-6">
            <HeadingTriggerRow
              icon={GraduationCap}
              label={PORTFOLIO_DATA.education.sectionLabel}
              active={active}
              triggerProps={triggerProps}
            />

            <h2 className="font-display uppercase leading-[0.9] tracking-tight text-[clamp(3rem,6vw,5.25rem)] text-[#171717]">
              <AnimatedHeadingLine active={active} shiftX={8}>
                {PORTFOLIO_DATA.education.heading}
              </AnimatedHeadingLine>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:flex lg:items-end lg:justify-end">
            <AnimatedAssociatedText
              active={active}
              activationCount={activationCount}
              className="max-w-md"
            >
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#171717]/80">
                {PORTFOLIO_DATA.education.intro}
              </p>
            </AnimatedAssociatedText>
          </div>
        </div>

        <div className="divide-y divide-[#171717]/25 border-b border-[#171717]">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline group"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="font-display text-3xl sm:text-4xl text-[#171717]/30 group-hover:text-[#D52E2E] transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <span className="font-mono-label text-[11px] tracking-[0.16em] text-[#D52E2E] font-semibold uppercase">
                  {item.indexLabel}
                </span>
              </div>

              <div className="md:col-span-6 space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171717]">
                  {item.degree}
                </h3>

                <p className="text-[15px] text-[#52504A] font-medium">
                  {item.institution}
                </p>
              </div>

              <div className="md:col-span-2 md:text-right">
                {item.timeline && (
                  <span className="font-mono-label text-xs tracking-[0.14em] uppercase text-[#171717] font-semibold">
                    {item.timeline}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}