import React from 'react'
import { PageHero } from '../components/ui/PageHero'
import { CtaCard } from '../components/ui/CtaCard'
import { InteractiveAccordion, type AccordionItem } from '../components/ui/InteractiveAccordion'

// 1. Applied & Impactful Research Items
const APPLIED_RESEARCH_ITEMS: AccordionItem[] = [
  {
    title: 'Real-World Problem Solving',
    description:
      'Conduct research addressing Africa’s most pressing challenges, delivering practical, community-focused AI solutions across our six core focus areas.',
  },
  {
    title: 'Collaborative Innovation',
    description:
      'Partner with universities, research institutes, and industry leaders to integrate diverse expertise into cutting-edge AI projects.',
  },
  {
    title: 'Data-Driven Insights',
    description:
      'Employ ethical, responsible data practices to inform research, model solutions, and guide policy and program development.',
  },
]

// 2. Experiential Education & Skills Development Items
const EXPERIENTIAL_EDUCATION_ITEMS: AccordionItem[] = [
  {
    title: 'Integrated Academic & Professional Program',
    description:
      'Develop world-class curricula, workshops, bootcamps, and certification programs in AI and Data Science for students and professionals.',
  },
  {
    title: 'Hands-On Learning',
    description:
      'Embed design projects, case studies, and real-world problem-solving into every program, ensuring knowledge is directly applicable.',
  },
  {
    title: 'Empowering Stakeholders',
    description:
      'Equip communities, institutions, and professionals with the skills, tools, and resources to leverage AI responsibly and effectively.',
  },
]

// 3. Strategic Partnerships & Ecosystem Leadership Items
const STRATEGIC_PARTNERSHIPS_ITEMS: AccordionItem[] = [
  {
    title: 'Government & NGO Collaboration',
    description:
      'Advise and co-create strategies with policymakers and development organizations to embed AI into national and regional agendas.',
  },
  {
    title: 'Private Sector Engagement',
    description:
      'Partner with forward-thinking companies to deploy responsible AI solutions that drive social and economic impact.',
  },
  {
    title: 'Ethical AI Advocacy',
    description:
      'Promote inclusive, transparent, and ethical AI practices, ensuring responsible data use and AI development across Africa.',
  },
]

// 4. Community-Centric Knowledge Sharing & Narrative Leadership Items
const COMMUNITY_NARRATIVE_ITEMS: AccordionItem[] = [
  {
    title: 'AI Practitioner Networks',
    description:
      'Build vibrant communities of AI professionals across Nigeria to share expertise and collaborate on projects.',
  },
  {
    title: 'Democratizing AI Knowledge',
    description:
      'Leverage accessible channels to educate, inform, and engage the public, shaping informed narratives around AI and technology adoption.',
  },
  {
    title: 'Storytelling for Impact',
    description:
      'Use research-backed stories and evidence-based communications to influence perceptions, policy, and practice.',
  },
]

// 5. Inclusion, Diversity, Equity & Access (IDEA) Items
const IDEA_ITEMS: AccordionItem[] = [
  {
    title: 'Equitable AI Development',
    description:
      'Design programs, projects, and research that mitigate bias and ensure fairness across all interventions.',
  },
  {
    title: 'Diverse & Inclusive Ecosystem',
    description:
      'Foster environments where all voices—regardless of gender, ethnicity, socioeconomic status, or religion—are heard, respected, and celebrated.',
  },
  {
    title: 'Empowerment & Growth',
    description:
      'Enable participants to take informed risks, innovate, and thrive while embedding principles of equality, justice, and opportunity in every initiative.',
  },
]

export const GlobalAiLeadership: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* 1. Page Hero Section */}
      <PageHero
        title={
          <>
            The Rise Networks <br className="hidden sm:inline" />
            Framework for Global <br className="hidden sm:inline" />
            AI Leadership
          </>
        }
        subtitle="Advancing sovereign AI capabilities, ethical governance, and homegrown technical excellence across the African continent and the Global South."
        bgImage="/images/page_hero_bg.png"
      />

      {/* 2. Applied & Impactful Research (Interactive Accordion - Right Image) */}
      <InteractiveAccordion
        title="Applied & Impactful Research"
        image="/images/partner_who_can_partner_img.png"
        imageAlt="Applied & Impactful Research - Rise Networks"
        items={APPLIED_RESEARCH_ITEMS}
        imagePosition="right"
        activeBgColor="bg-primary"
        defaultIndex={0}
        autoPlayInterval={5000}
      />

      {/* 3. Experiential Education & Skills Development (Interactive Accordion - Left Image) */}
      <InteractiveAccordion
        title={
          <>
            Experiential Education <br className="hidden sm:inline" />
            & Skills Development
          </>
        }
        image="/images/partner_who_can_partner_img.png"
        imageAlt="Experiential Education & Skills Development - Rise Networks"
        items={EXPERIENTIAL_EDUCATION_ITEMS}
        imagePosition="left"
        activeBgColor="bg-[#0EA759]"
        defaultIndex={0}
        autoPlayInterval={5000}
      />

      {/* 4. Strategic Partnerships & Ecosystem Leadership (Interactive Accordion - Right Image) */}
      <InteractiveAccordion
        title={
          <>
            Strategic Partnerships & <br className="hidden sm:inline" />
            Ecosystem Leadership
          </>
        }
        image="/images/partner_who_can_partner_img.png"
        imageAlt="Strategic Partnerships & Ecosystem Leadership - Rise Networks"
        items={STRATEGIC_PARTNERSHIPS_ITEMS}
        imagePosition="right"
        activeBgColor="bg-[#29ABE2]"
        defaultIndex={0}
        autoPlayInterval={5000}
      />

      {/* 5. Community-Centric Knowledge Sharing & Narrative Leadership (Interactive Accordion - Left Image) */}
      <InteractiveAccordion
        title={
          <>
            Community-Centric Knowledge <br className="hidden sm:inline" />
            Sharing & Narrative Leadership
          </>
        }
        image="/images/partner_who_can_partner_img.png"
        imageAlt="Community-Centric Knowledge Sharing & Narrative Leadership - Rise Networks"
        items={COMMUNITY_NARRATIVE_ITEMS}
        imagePosition="left"
        activeBgColor="bg-[#A9518B]"
        defaultIndex={1}
        autoPlayInterval={5000}
      />

      {/* 6. Inclusion, Diversity, Equity & Access (IDEA) (Interactive Accordion - Right Image) */}
      <InteractiveAccordion
        title={
          <>
            Inclusion, Diversity, <br className="hidden sm:inline" />
            Equity & Access (IDEA)
          </>
        }
        image="/images/partner_who_can_partner_img.png"
        imageAlt="Inclusion, Diversity, Equity & Access (IDEA) - Rise Networks"
        items={IDEA_ITEMS}
        imagePosition="right"
        activeBgColor="bg-primary"
        defaultIndex={2}
        autoPlayInterval={5000}
      />

      {/* 7. Ready to Shape Africa's Tech Future CTA Card overlapping into Footer */}
      <CtaCard overlapFooter={true} />
    </div>
  )
}

export default GlobalAiLeadership
