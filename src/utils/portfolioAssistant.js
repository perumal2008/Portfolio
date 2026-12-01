import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * Deterministic, profile-grounded Portfolio Assistant.
 * Answers visitor questions strictly from PORTFOLIO_DATA without inventing
 * external facts, achievements, or unverified claims.
 */

export const QUICK_PROMPTS = [
  { id: 'overview', label: 'Summarize profile' },
  { id: 'breaklingual', label: 'Tell me about BreakLingual' },
  { id: 'skills', label: 'List technical stack' },
  { id: 'education', label: 'Education & CGPA' },
  { id: 'contact', label: 'Contact details' },
];

/**
 * Generates an accurate, grounded response and optional jump section for a visitor query.
 * @param {string} rawQuery
 * @returns {{ text: string, actionSection?: string, actionLabel?: string }}
 */
export function generatePortfolioReply(rawQuery) {
  const query = (rawQuery || '').toLowerCase().trim();
  const { personal, education, skillCategories, coreInterests, projects, contact } = PORTFOLIO_DATA;

  if (!query) {
    return {
      text: 'Ask me about education, technical skills, BreakLingual, Export Buyer Dashboard, career goals, or contact details.',
    };
  }

  if (query.includes('breaklingual') || query.includes('inclusive') || query.includes('language')) {
    const project = projects[0];
    return {
      text: `${project.title}: ${project.description} Built using ${project.technologies.join(', ')}.`,
      actionSection: 'projects',
      actionLabel: 'View Projects Section',
    };
  }

  if (query.includes('export') || query.includes('buyer') || query.includes('dashboard')) {
    const project = projects[1];
    return {
      text: `${project.title}: ${project.description} Technologies include ${project.technologies.join(', ')}.`,
      actionSection: 'projects',
      actionLabel: 'View Projects Section',
    };
  }

  if (query.includes('project') || query.includes('built') || query.includes('work')) {
    return {
      text: `Featured projects: (1) ${projects[0].title} — ${projects[0].description} (2) ${projects[1].title} — ${projects[1].description}`,
      actionSection: 'projects',
      actionLabel: 'Jump to Projects',
    };
  }

  if (
    query.includes('education') ||
    query.includes('anna') ||
    query.includes('cgpa') ||
    query.includes('degree') ||
    query.includes('year') ||
    query.includes('college') ||
    query.includes('university')
  ) {
    return {
      text: `Currently in ${education.academicYear} pursuing ${education.degree} at ${education.university}, with a CGPA of ${education.cgpa}.`,
      actionSection: 'education',
      actionLabel: 'View Education Details',
    };
  }

  if (
    query.includes('skill') ||
    query.includes('stack') ||
    query.includes('tech') ||
    query.includes('frontend') ||
    query.includes('backend') ||
    query.includes('database') ||
    query.includes('tool') ||
    query.includes('react') ||
    query.includes('java') ||
    query.includes('docker')
  ) {
    const summary = skillCategories
      .map((cat) => `${cat.title}: ${cat.items.map((item) => item.name).join(', ')}`)
      .join(' | ');
    return {
      text: summary,
      actionSection: 'skills',
      actionLabel: 'Explore Skills Section',
    };
  }

  if (
    query.includes('interest') ||
    query.includes('cyber') ||
    query.includes('ai') ||
    query.includes('artificial') ||
    query.includes('goal')
  ) {
    const interestsList = coreInterests.map((item) => item.title).join(', ');
    return {
      text: `Core interests include ${interestsList}. Goal: become a skilled software developer while continuously improving technical knowledge and practical development skills.`,
      actionSection: 'about',
      actionLabel: 'Read About Me',
    };
  }

  if (
    query.includes('contact') ||
    query.includes('email') ||
    query.includes('linkedin') ||
    query.includes('github') ||
    query.includes('reach') ||
    query.includes('hire')
  ) {
    return {
      text: `Email: ${contact.email} | LinkedIn: ${contact.linkedin} | GitHub: ${contact.github}. You can also validate and prepare a message using the Contact form below.`,
      actionSection: 'contact',
      actionLabel: 'Go to Contact Section',
    };
  }

  if (
    query.includes('summary') ||
    query.includes('summarize') ||
    query.includes('overview') ||
    query.includes('who') ||
    query.includes('about') ||
    query.includes('profile') ||
    query.includes('hello') ||
    query.includes('hi')
  ) {
    return {
      text: `${personal.name} — ${personal.title}. ${education.academicYear} ${education.degree} student at ${education.university} (CGPA: ${education.cgpa}). Focus areas: ${coreInterests
        .map((c) => c.title)
        .join(', ')}.`,
      actionSection: 'about',
      actionLabel: 'View Full Profile',
    };
  }

  return {
    text: `I only answer using verified portfolio information: ask about education (${education.university}, CGPA ${education.cgpa}), technical skills, BreakLingual, Export Buyer Dashboard, core interests, or contact links.`,
  };
}
