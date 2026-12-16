import type { AboutFact, Profile, TechItem } from '../types/portfolio';

function joinWithAnd(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

/**
 * Builds the default "A few things about me" cards from the profile and skills.
 * Admins can edit or replace these in the About Cards panel.
 */
export function createDefaultAboutFacts(
  profile: Profile,
  techStack: TechItem[] = []
): AboutFact[] {
  const schoolParts = profile.school
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  const schoolName =
    schoolParts.length > 1 ? schoolParts[schoolParts.length - 1] : profile.school.trim();
  const programme = schoolParts.length > 1 ? schoolParts.slice(0, -1).join(', ') : '';

  const categories = Array.from(
    new Set(techStack.map((item) => item.category?.trim()).filter(Boolean))
  );
  const skillNames = techStack.map((item) => item.name).filter(Boolean);
  const exploring = skillNames.slice(-3);

  return [
    {
      id: 'fact-education',
      label: 'Education',
      headline: schoolName || 'Education',
      detail: programme
        ? `Currently pursuing ${programme}.`
        : `Ongoing professional development as a ${profile.role.toLowerCase()}.`,
      tags: schoolParts.slice(0, 2),
      icon: 'education',
      accent: 'sage',
    },
    {
      id: 'fact-interests',
      label: 'Interests',
      headline:
        categories.length > 0 ? categories.slice(0, 3).join(' · ') : 'Web Development',
      detail:
        'Focused on building reliable, well-designed web applications across the front end and back end.',
      tags: skillNames.slice(0, 4),
      icon: 'code',
      accent: 'blush',
    },
    {
      id: 'fact-exploring',
      label: 'Exploring',
      headline: exploring[0] ? `Currently exploring ${exploring[0]}` : 'Continuous learning',
      detail: exploring.length
        ? `Expanding my skill set in ${joinWithAnd(exploring)} through hands-on projects.`
        : 'Continuing to expand my technical skill set through hands-on projects.',
      tags: exploring,
      icon: 'lightbulb',
      accent: 'butter',
    },
    {
      id: 'fact-creativity',
      label: 'Creativity',
      headline: 'Designing with purpose',
      detail:
        'Focused on clear interfaces, thoughtful details, and code that is easy to maintain.',
      tags: ['Interface design', 'Usability', 'Clean code'],
      icon: 'sparkles',
      accent: 'light',
    },
  ];
}
