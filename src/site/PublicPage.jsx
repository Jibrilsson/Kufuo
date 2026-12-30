import { Policy } from './Policy';
import { articles } from './pages';
import { Contact, Fields, Help } from './Tools';
import { Experts, Process, InterviewGuide, Opportunities, Stories } from './Experts';
import { Licensing } from './Enterprise';
import { Companies, Hiring, Vetting } from './Companies';
import { HumanData, Evaluation, Recruitment } from './Services';
import { ContactUs } from './ContactUs';
import { About, Careers, Newsroom, Publications, Benchmarks, ArabicEvaluation, Article } from './Editorial';

const layouts = {
  '/experts': Experts,
  '/experts/fields': Fields,
  '/experts/how-it-works': Process,
  '/experts/interview': InterviewGuide,
  '/opportunities': Opportunities,
  '/experts/stories': Stories,
  '/help': Help,
  '/enterprise': Companies,
  '/enterprise/how-hiring-works': Hiring,
  '/enterprise/vetting': Vetting,
  '/enterprise/sourcing': Recruitment,
  '/enterprise/project-talent': HumanData,
  '/enterprise/consulting': Evaluation,
  '/enterprise/human-data': HumanData,
  '/enterprise/ai-evaluation': Evaluation,
  '/enterprise/recruitment': Recruitment,
  '/enterprise/data': Licensing,
  '/contact': Contact,
  '/research/benchmarks': Benchmarks,
  '/research/publications': Publications,
  '/research/arabic': ArabicEvaluation,
  '/about': About,
  '/careers': Careers,
  '/terms': Policy,
  '/privacy': Policy,
  '/newsroom': Newsroom,
};

export function PublicPage({path}) {
  if (path === '/contact-us') return <ContactUs/>;
  if (path === '/contact') return <Contact/>;
  const Layout = articles[path] ? Article : layouts[path];
  return <div className="public-site"><Layout path={path}/></div>;
}
