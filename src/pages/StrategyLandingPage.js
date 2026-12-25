import React, { useEffect } from 'react';
import {
  AnimateOnScroll,
  ScrollRevealObserver,
  StrategyScrollingBanner,
  StrategyTopVideo,
  StrategyProblem,
  StrategyWhyScale,
  StrategyFounderTrap,
  StrategyCoach,
  StrategyCoachAchievements,
  StrategyLearn,
  StrategyModel,
  StrategyWhyDifferent,
  StrategyTestimonials,
  StrategyFeedback,
  StrategyForNotFor,
  StrategyPriceJustification,
  StrategyPricing,
  StrategyForm,
  StrategyStickyBar,
  StrategyMoneyBackGuarantee,
  StrategyFAQ,
  StrategyFooter,
  StrategyWhatsAppButton,
} from '../components/strategy';
import { useConfig } from '../context/ConfigContext';

const defaultTheme = {
  primary: '#f77c18',
  accent: '#f77c18',
  accentHover: '#e66b0a',
  backgroundLight: '#f8f7f5',
  backgroundDark: '#064e3b',
  cardDark: '#1e3a32',
};

const DEFAULT_SECTION_ORDER = [
  'topVideo', 'whyScale', 'problem', 'founderTrap', 'coach', 'coachAchievements', 'learn', 'founderModel',
  'whyDifferent', 'testimonials', 'feedback', 'forNotFor', 'pricing', 'priceJustification',
  'form', 'moneyBackGuarantee', 'faq', 'footer',
];

const SECTION_COMPONENTS = {
  topVideo: StrategyTopVideo,
  whyScale: StrategyWhyScale,
  problem: StrategyProblem,
  founderTrap: StrategyFounderTrap,
  coach: StrategyCoach,
  coachAchievements: StrategyCoachAchievements,
  learn: StrategyLearn,
  founderModel: StrategyModel,
  whyDifferent: StrategyWhyDifferent,
  testimonials: StrategyTestimonials,
  feedback: StrategyFeedback,
  forNotFor: StrategyForNotFor,
  pricing: StrategyPricing,
  priceJustification: StrategyPriceJustification,
  form: StrategyForm,
  moneyBackGuarantee: StrategyMoneyBackGuarantee,
  faq: StrategyFAQ,
  footer: StrategyFooter,
};

const FONT_STACKS = {
  Inter: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  Poppins: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  Roboto: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  Montserrat: "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  "Nunito Sans": "'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

export function StrategyLandingPage() {
  const { config } = useConfig();
  const theme = config.strategyLayout?.theme || defaultTheme;
  const selectedFont = config.strategyLayout?.fontFamily || 'Inter';
  const fontStack = FONT_STACKS[selectedFont] || FONT_STACKS.Inter;

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = theme.backgroundLight;
    document.body.style.minHeight = 'max(884px, 100dvh)';
    document.body.style.color = '';
    return () => {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '';
      document.body.style.minHeight = '';
    };
  }, [theme.backgroundLight]);

  const themeVars = {
    '--theme-primary': theme.primary,
    '--theme-accent': theme.accent,
    '--theme-accent-hover': theme.accentHover,
    '--theme-background-light': theme.backgroundLight,
    '--theme-background-dark': theme.backgroundDark,
    '--theme-card-dark': theme.cardDark,
    '--site-font-family': fontStack,
  };

  const order = config.strategyLayout?.sectionOrder;
  const sectionOrder = Array.isArray(order) && order.length > 0
    ? [...order].filter((id) => SECTION_COMPONENTS[id])
    : DEFAULT_SECTION_ORDER;
  const missing = DEFAULT_SECTION_ORDER.filter((id) => !sectionOrder.includes(id));
  const orderedIds = [...sectionOrder, ...missing];
  const visibility = config.strategyLayout?.sectionVisibility || {};
  const visibleIds = orderedIds.filter((id) => visibility[id] !== false);

  return (
    <div
      className="strategy-landing min-h-screen text-slate-900 dark:text-slate-100 pb-20"
      style={{ backgroundColor: theme.backgroundLight, ...themeVars }}
    >
      <ScrollRevealObserver dependency={visibleIds.join(',')} />
      <AnimateOnScroll key="scrolling-banner"><StrategyScrollingBanner /></AnimateOnScroll>
      {visibleIds.map((id) => {
        const Comp = SECTION_COMPONENTS[id];
        return Comp ? <AnimateOnScroll key={id}><Comp /></AnimateOnScroll> : null;
      })}
      <StrategyStickyBar />
      <StrategyWhatsAppButton />
    </div>
  );
}
