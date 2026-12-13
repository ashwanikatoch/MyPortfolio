import { useEffect, useState } from 'react';
import { ArrowUpRight, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  AnimatedAssociatedText,
  AnimatedHeadingLine,
  HeadingTriggerRow,
  useHeadingInteraction,
} from './InteractiveHeading';

export default function About() {
  const [leadStatement, setLeadStatement] = useState(
    PORTFOLIO_DATA.about.leadStatement
  );
  const [body, setBody] = useState(PORTFOLIO_DATA.about.body);
  const { active, activationCount, triggerProps } = useHeadingInteraction();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profileDoc = await getDoc(doc(db, 'portfolio', 'profile'));

        if (profileDoc.exists()) {
          const data = profileDoc.data();

          if (data.aboutLeadStatement) {
            setLeadStatement(data.aboutLeadStatement);
          }

          if (data.aboutBody) {
            setBody(data.aboutBody);
          }
        }
      } catch (error) {
        console.error('Error fetching about section:', error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <section id="about" className="border-b border-[#171717]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">

        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D6D1C4] mb-12 lg:mb-16">
          <HeadingTriggerRow
            icon={UserCheck}
            label={PORTFOLIO_DATA.about.sectionNumber}
            active={active}
            triggerProps={triggerProps}
            labelClassName="font-mono-label text-xs tracking-[0.16em] text-[#171717] uppercase font-semibold"
            className="mb-0"
          />
          <span className="font-mono-label text-[11px] tracking-[0.18em] text-[#D52E2E] uppercase font-medium">
            {PORTFOLIO_DATA.about.microLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="font-display uppercase leading-[0.9] tracking-tight text-[clamp(3.25rem,7vw,6.25rem)] text-[#171717]">
              <AnimatedHeadingLine active={active} shiftX={6}>CURIOUS</AnimatedHeadingLine>
              <AnimatedHeadingLine active={active} shiftX={10} delay={0.03}>ABOUT HOW</AnimatedHeadingLine>
              <AnimatedHeadingLine active={active} shiftX={14} delay={0.06} className="block text-[#D52E2E]">BUSINESS</AnimatedHeadingLine>
              <AnimatedHeadingLine active={active} shiftX={18} delay={0.09}>WORKS.</AnimatedHeadingLine>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pt-3 flex flex-col justify-between gap-8"
          >
            <AnimatedAssociatedText
              active={active}
              activationCount={activationCount}
              className="max-w-xl"
            >
              <div className="space-y-6">
                <p className="text-xl sm:text-2xl font-semibold leading-[1.4] tracking-tight text-[#171717]">
                  {leadStatement}
                </p>

                <div className="w-12 h-[2px] bg-[#D52E2E]" aria-hidden="true" />

                <p className="text-[15px] sm:text-base leading-[1.75] text-[#171717]/80">
                  {body}
                </p>
              </div>
            </AnimatedAssociatedText>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-mono-label text-xs font-semibold tracking-[0.16em] uppercase text-[#171717] hover:text-[#D52E2E] border-b border-[#171717] hover:border-[#D52E2E] pb-1.5 transition-colors group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52E2E]"
              >
                <span>LET’S CONNECT</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#D52E2E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}