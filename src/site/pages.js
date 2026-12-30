import { inquiriesEnabled } from '../access.js';
// Public routes are explicit so unknown paths still reach the application router.
export const postingPath = '/enterprise/post-a-job';
export const postingLink = ['Post a job',postingPath];
export const groupNames = { Enterprise: 'For Companies', Experts: 'For Professionals', Company: 'Kufuo' };
const allMenus = {
  Experts: [
    ['Professional overview', '/experts'],
    ['Areas of expertise', '/experts/fields'],
    ['How it works', '/experts/how-it-works'],
    ['Interview guide', '/experts/interview'],
    ['Explore opportunities', '/opportunities'],
    ['Expert stories', '/experts/stories'],
    ['Help center', '/help'],
  ],
  Enterprise: [
    ['Company overview', '/enterprise'],
    ['How hiring works', '/enterprise/how-hiring-works'],
    ['Our vetting process', '/enterprise/vetting'],
    ['Expert sourcing', '/enterprise/sourcing'],
    ['Project-based talent', '/enterprise/project-talent'],
    ['Expert consulting', '/enterprise/consulting'],
    ['Data monetization', '/enterprise/data'],
    ['Contact sales', '/contact'],
  ],
  Research: [
    ['AI benchmarks', '/research/benchmarks'],
    ['Research publications', '/research/publications'],
    ['Arabic AI evaluation', '/research/arabic'],
  ],
  Company: [
    ['About Kufuo', '/about'],
    ['Contact us', '/contact-us'],
    ['Careers', '/careers'],
    ['Newsroom', '/newsroom'],
    ['Privacy notice', '/privacy'],
    ['Terms of use', '/terms'],
  ],
};

const allPages = {
  '/experts': ['Your next opportunity starts here.', 'Show companies what you can do. Build one profile around your best work and use it to apply for roles you choose.', 'network'],
  '/experts/fields': ['Areas of expertise', 'Find the field that best reflects your experience and explore the kinds of work it can involve.', 'fold'],
  '/experts/how-it-works': ['How it works', 'Explore jobs as soon as you join. To apply, complete your profile, take the AI interview and upload your ID for review.', 'wave'],
  '/experts/interview': ['How interviews work', 'A short AI voice interview is part of getting approved to apply. It gives you a chance to explain how you approach a problem and why you chose one solution over another.', 'voice'],
  '/opportunities': ['Explore opportunities', 'Find projects that need your experience. You can also join the network now and hear from us when there’s a match.', 'wave'],
  '/experts/stories': ['Expert stories', 'See how a professional’s perspective can change the way an AI response is judged.', 'network'],
  '/help': ['Help center', 'Find answers about profile approval, interviews and applying for roles.', 'fold'],
  '/enterprise': ['Hire with confidence.', 'Post a job and hear from professionals whose experience we’ve reviewed. You decide who to interview and hire.'],
  '/enterprise/how-hiring-works': ['How hiring works', 'From defining the role to agreeing on an offer, your team makes the hiring decisions.'],
  '/enterprise/vetting': ['Our vetting process', 'See what Kufuo reviews before a professional can apply for your role and what your team still needs to check.'],
  '/enterprise/sourcing': ['Expert sourcing', 'When your team needs a specialist, we look for professionals whose experience and availability fit the role.', 'fold'],
  '/enterprise/project-talent': ['Project-based talent', 'Bring in an expert for a specific deliverable. Set the scope, timeline and budget around the work you need done.', 'fold'],
  '/enterprise/consulting': ['Expert consulting', 'Talk through a decision with a professional who understands your field. Explore the trade-offs before committing time or budget.', 'fold'],
  '/enterprise/human-data': ['Human data', 'Give your model a clear standard to learn from. Specialists turn your requirements into training data that captures both the right answer and the reasoning behind it.', 'fold'],
  '/enterprise/ai-evaluation': ['AI evaluation', 'Find out which requirements your model meets, which it misses and what your team should investigate next.', 'fold'],
  '/enterprise/recruitment': ['Expert recruitment', 'Bring specialists into a project your team manages. We look for people whose experience, language skills and availability fit the work.', 'fold'],
  '/enterprise/data': ['Data monetization', 'Explore licensing a collection your organization controls for AI training or evaluation. Start with a description of the material and its permitted uses.', 'fold'],
  '/contact-us': ['Contact us', 'Get help with an application, ask about your data or send a general question to Kufuo.'],
  '/contact': ['Contact sales', 'Ask about hiring across teams, planning a project or working with Kufuo. We’ll follow up by email.'],
  '/research/benchmarks': ['AI benchmarks', 'A useful benchmark starts with a concrete task and a clear definition of success. Try judging a response with our example criteria.', 'wave'],
  '/research/publications': ['Research publications', 'Read our methods notes on designing expert tasks and evaluating responses across languages.', 'fold'],
  '/research/arabic': ['Arabic AI evaluation', 'An answer can sound natural and still change the meaning. Explore how to check intent, tone and important details in Arabic.', 'voice'],
  '/about': ['About Kufuo', 'Kufuo connects companies with professionals whose experience we’ve reviewed. Companies share roles and professionals choose where to apply.', 'fold'],
  '/mission': ['Our mission', 'Give the people who do the work a say in how AI learns to do it.', 'wave'],
  '/careers': ['Careers at Kufuo', 'Help us build the tools that bring professionals and AI teams together.', 'fold'],
  '/security': ['Security', 'What to share when you apply, how to protect your work in an interview and what to leave out of a project inquiry.', 'network'],
  '/privacy': ['Privacy notice', 'What you share with Kufuo when you apply, take an interview or contact us about a project.'],
  '/terms': ['Terms of use', 'Guidelines for using Kufuo, applying to the expert network and discussing projects.'],
  '/newsroom': ['Newsroom', 'Company updates and new ways to work with Kufuo.', 'voice'],
};

const allArticles = {
  '/research/publications/task-design': {
    parent: '/research/publications', category: 'Methods note', title: 'How to turn a work task into a benchmark',
    lead: 'Start with a decision you can observe. For a scheduling assistant, that might be finding the first meeting time that works for everyone.',
    sections: [
      ['Write down the constraints', 'Suppose a room is available from 10 to 11, the host arrives at 10:15 and a guest leaves at 10:45. A 30-minute meeting fits exactly once. The useful part of this task is the intersection of those three constraints.'],
      ['Decide what earns credit', 'An answer should give the 10:15 start, the 10:45 finish and an explanation of why earlier and later slots fail. Score those separately. This makes a lucky guess distinguishable from a complete answer.'],
      ['Change one detail', 'Move the guest’s departure to 10:40. Now the longest available slot is 25 minutes. Check whether the model flags the conflict or repeats the old time. Keep both versions together when you review the results.'],
      ['Check the task with a second person', 'Have another reviewer solve both versions without seeing the key. If reviewers disagree about whether a meeting can finish exactly at the departure time, make that assumption explicit before scoring models.'],
    ], next: ['Try the benchmark', '/research/benchmarks'],
  },
  '/research/publications/arabic-intent': {
    parent: '/research/publications', category: 'Methods note', title: 'Preserving intent across Arabic registers',
    lead: 'When a message moves from conversational Arabic into formal prose, a small change in wording can turn a request into a promise.',
    sections: [
      ['Identify the action', 'Consider “ممكن تأجلون الموعد لبعد العصر؟”. The speaker asks whether a meeting can move. There is no confirmation and no exact hour. Write down these facts before looking at any proposed rewrite.'],
      ['Check the level of certainty', '“هل يمكن تأجيل الموعد إلى ما بعد العصر؟” keeps the question open. “تم تأجيل الموعد إلى الساعة الرابعة” announces a decision and invents a time. Both read smoothly, yet only one preserves what the speaker said.'],
      ['Separate meaning from register', 'Ask reviewers to assess the action, timing and certainty first. Then ask whether the phrasing suits the intended audience. A formal style should never earn back points for a changed fact.'],
      ['Keep room for alternatives', 'Different speakers may use different words for a perfectly good question. Allow multiple phrasings and record the exact phrase that justifies each judgment.'],
    ], next: ['Explore Arabic evaluation', '/research/arabic'],
  },
  '/newsroom/expert-network': {
    parent: '/newsroom', category: 'Company update', title: 'Building Kufuo’s expert network',
    lead: 'We’re starting with the people who know how to recognize a good answer in their field.',
    sections: [
      ['What we’re building', 'A project can ask a designer to compare checkout flows or a language specialist to catch a shift in meaning. We’re bringing these skills together so teams can evaluate AI on work professionals recognize.'],
      ['What happens after you apply', 'We review your experience and may invite you to a short assessment. Joining the network gives us a way to reach you when relevant work becomes available. Project invitations are separate from applications.'],
      ['For organizations', 'Teams can describe the work they want to evaluate, the skills involved and what they would consider a useful outcome. Those briefs help us understand which specialties to recruit.'],
    ], next: ['Explore the network', '/experts'],
  },
};

const allServices = {
  '/enterprise/sourcing': {
    name: 'Expert sourcing', cta: 'Find a specialist',
    intro: 'Find people with the right background to work alongside your team.',
    prompt: 'What will the specialist do, and which skills, languages and working hours are essential?',
    steps: [
      ['Describe the role', 'Tell us what the person will be responsible for, which experience matters and when you need them.'],
      ['Review relevant work', 'We compare past projects with your requirements and check which professionals are interested and available.'],
      ['Choose who to meet', 'You review the matches and decide who to speak with about joining your team.'],
    ],
    output: 'A shortlist showing each person’s relevant experience and availability. Your team decides who to engage and how to structure the work.',
  },
  '/enterprise/project-talent': {
    name: 'Project-based talent', cta: 'Discuss a project',
    intro: 'Bring a specialist in to complete a defined piece of work by an agreed date.',
    prompt: 'What should the expert deliver, when is it due and how will you review the work?',
    steps: [
      ['Define the deliverable', 'Describe the outcome you need, the deadline and who will review the work.'],
      ['Find the right experience', 'We look for professionals who have delivered similar work and can commit to your timeline.'],
      ['Agree on the work', 'Confirm the scope, milestones, fees and review process with the expert before the project starts.'],
    ],
    output: 'A match for the project and a clear scope to agree with the expert. Your team reviews the finished work against the requirements you set together.',
  },
  '/enterprise/consulting': {
    name: 'Expert consulting', cta: 'Request a consultation',
    intro: 'Get a second opinion from someone who has faced a similar decision.',
    prompt: 'What decision are you facing, and what experience would help you weigh your options?',
    steps: [
      ['Frame the question', 'Describe the decision, the options you’re considering and any constraints. Leave confidential details out of the initial brief.'],
      ['Identify a specialist', 'We look for someone with direct experience of the question and check their availability.'],
      ['Plan the conversation', 'Agree on the agenda, timing and fee. During the consultation, ask the expert to challenge assumptions and explain the trade-offs.'],
    ],
    output: 'A focused conversation about your options, risks and open questions. You decide which steps to take. Agree on any written follow-up in advance.',
  },
  '/enterprise/human-data': {
    name: 'Human data', cta: 'Discuss your data needs',
    intro: 'You need reliable training material that reflects the rules and decisions in your field.',
    prompt: 'Which tasks should the model learn, and what requirements should a correct answer meet?',
    steps: [
      ['Define the task', 'Share the audience, the decisions the model needs to make and the rules it must follow. Agree on the format and quality criteria before work begins.'],
      ['Write the reference answers', 'Specialists write requests and responses in the language of the work. They explain which facts or constraints determine each answer.'],
      ['Review the collection', 'A second reviewer checks the answers against your requirements and flags unclear instructions for resolution.'],
    ],
    output: 'A collection of requests, reference answers and review notes in the agreed format. Your team can trace each answer to the rule or decision it teaches.',
  },
  '/enterprise/ai-evaluation': {
    name: 'AI evaluation', cta: 'Evaluate your AI',
    intro: 'You have model responses and need to know how well they meet your standards.',
    prompt: 'What does your model do, and which decisions or mistakes should reviewers focus on?',
    steps: [
      ['What you share', 'Provide the task, the responses to review and the requirements that matter to the people who use your system. We agree on how to judge each requirement.'],
      ['What experts assess', 'Reviewers compare the answers against the same criteria. They identify the specific wording or missing information behind each judgment.'],
      ['How differences are resolved', 'When reviewers disagree, they compare their evidence. If the standard is ambiguous, we clarify it with your team and revisit the affected decisions.'],
    ],
    output: 'A report explaining where responses meet or miss each criterion. When comparing alternatives, you see which response reviewers prefer and the evidence behind their choice.',
  },
  '/enterprise/recruitment': {
    name: 'Expert recruitment', cta: 'Find experts',
    intro: 'You manage the project and need specialists who can make the decisions it requires.',
    prompt: 'Which specialties, languages, experience and weekly availability does your project require?',
    steps: [
      ['Describe the work', 'Tell us what the specialists will do, which skills or credentials matter and how much time the project requires.'],
      ['Assess relevant experience', 'We review professional backgrounds against the brief and use a short work exercise to assess the decisions the role involves.'],
      ['Confirm availability', 'We check the proposed schedule with candidates before sharing matches for your review.'],
    ],
    output: 'A shortlist explaining how each person’s experience and availability fit your brief. Your team decides who to work with and agrees on the scope before the project begins.',
  },
  '/enterprise/data': {
    name: 'Data monetization', summary: 'Explore a licensing arrangement for material you control.',
    steps: [
      ['Describe the collection', 'Share the format, approximate size, language and subject. Keep the actual files with your organization.'],
      ['Set boundaries', 'Identify who controls the material, which uses are permitted and what must be excluded.'],
      ['Discuss a proposal', 'Define the intended use, access period, delivery format and commercial terms before sharing any files.'],
    ],
    example: ['Technical publishing', 'A publisher wants to explore licensing a catalog of original equipment manuals for evaluating a search assistant.', 'An outline of eligible editions, excluded content and a proposed evaluation use. Any license would require a separate agreement.'],
  },
};

// Remove a route here to restore its menu entry, page and any related service or articles.
export const deferred = {
  ...(!inquiriesEnabled ? { '/contact': '/enterprise' } : {}),
  '/mission': '/about#mission',
  '/security': '/about#security',
  '/opportunities': '/experts',
  '/experts/stories': '/experts/fields',
  '/enterprise/find-talent': '/enterprise',
  '/enterprise/sourcing': '/enterprise',
  '/enterprise/project-talent': '/enterprise/how-hiring-works',
  '/enterprise/consulting': '/enterprise',
  '/enterprise/human-data': '/enterprise',
  '/enterprise/ai-evaluation': '/enterprise',
  '/enterprise/recruitment': '/enterprise',
  '/enterprise/data': '/enterprise',
  '/research/benchmarks': '/enterprise',
  '/research/publications': '/enterprise',
  '/research/arabic': '/enterprise',
  '/careers': '/about',
  '/newsroom': '/about',
};

const visible = path => !Object.hasOwn(deferred, path);
const published = records => Object.fromEntries(Object.entries(records)
  .filter(([path, item]) => visible(path) && (!item.parent || visible(item.parent))));
export const pages = published(allPages);
export const articles = published(allArticles);
export const services = Object.fromEntries(Object.entries(allServices).filter(([path]) => !Object.hasOwn(deferred, path)));
// Resolve old service bookmarks directly, including legacy hash links.
export const serviceBookmarks = Object.fromEntries(
  Object.keys(allServices).filter(path => path !== '/enterprise/data')
    .map(path => ['#' + path.split('/').pop(), deferred[path] || path])
);
export const menus = Object.fromEntries(Object.entries(allMenus)
  .map(([group, links]) => [group, links.filter(([, path]) => visible(path))])
  .filter(([, links]) => links.length));

export const contactPage = allPages['/contact'];
export const legalLinks = menus.Company.filter(([,path]) => path === '/privacy' || path === '/terms');

// Local intake can be available even when the static export has sales disabled.
export function navigationGroups(inquiries, hiring = false) {
  const groups = {};
  for (const [name, links] of Object.entries(menus)) {
    groups[name] = links.filter(link => !legalLinks.includes(link));
  }
  groups.Enterprise = allMenus.Enterprise
    .filter(([,path]) => path === '/contact' ? inquiries : visible(path));
  if (hiring) groups.Enterprise.splice(1,0,['Company dashboard','/company'],postingLink);
  if (hiring) groups.Experts.splice(1,0,['Professional dashboard','/app'],['Explore opportunities','/app/opportunities']);
  return groups;
}

export function publicDestination(path, inquiries = inquiriesEnabled, hiring = false) {
  if (path === '/company' || path.startsWith('/company/')) return hiring ? path : '/enterprise';
  if (path === postingPath || path === '/enterprise/find-talent') return hiring ? postingPath : '/enterprise';
  if (path === '/contact') return inquiries ? path : '/enterprise';
  const parent = allArticles[path]?.parent;
  return deferred[path] || deferred[parent] || path;
}
