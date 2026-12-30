import { fields } from '../content.json';

// Use the same field names as the application and hiring inquiry forms.
const specialties = {
  'Software engineering': [7988087, 'Web and mobile development, systems architecture, testing and code review.'],
  Design: [196646, 'Product design, user research, prototyping, accessibility and design systems.'],
  Finance: [7681088, 'Financial modeling, forecasting, accounting and investment analysis.'],
  Medicine: [5998487, 'Clinical practice, medical writing, patient education and evidence review.'],
  Law: [8872393, 'Contract review, legal research, regulatory compliance and policy analysis.'],
  Research: [4031523, 'Study design, literature reviews, data collection and interpretation.'],
  Languages: [6549627, 'Translation, localization, terminology and language quality review.'],
  Writing: [37778746, 'Editorial strategy, technical writing, copywriting and editing.'],
  Mathematics: [7222860, 'Statistics, mathematical modeling, optimization and quantitative analysis.'],
};

export const disciplines = fields.flat().map(([name]) => {
  const [image, task] = specialties[name];
  return {name, image, task};
});

export function searchFields(query) {
  const term = query.trim().toLowerCase();
  const exact = disciplines.find(({name}) => name.toLowerCase() === term);
  if (exact) return [exact];
  return disciplines.filter(({name,task}) => (name + ' ' + task).toLowerCase().includes(term));
}
