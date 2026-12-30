import { Film, Photo } from './Media';
import { Action, More } from './Shared';
import { Questions, Invitation } from './AudienceParts';
import { pages, postingLink } from './pages';
import { useIntake } from './intake';
import { InquiryButton } from './Inquiry';
import review from './icons/review.svg';
import brief from './icons/define.svg';
import conversation from './icons/collaborate.svg';

const hiring = ['How hiring works', '/enterprise/how-hiring-works'];
const vetting = ['Our vetting process', '/enterprise/vetting'];
const sales = ['Contact sales', '/contact'];
const advantages = [
  [review, 'Start with a reviewed profile', 'Kufuo handles the initial review of experience and work examples before anyone applies.'],
  [brief, 'Compare relevant work', 'Look at the decisions candidates made and what they achieved to see whose experience fits.'],
  [conversation, 'Make interviews count', 'Use the first conversation to explore how a candidate would approach the work ahead.'],
];
const teamNeeds = [
  ['Startups', 'Make an early hire', 'Look for someone who has taken a project from an open question to a working result and can own the next one.'],
  ['Growing businesses', 'Add a missing skill', 'Bring in a specialist for a defined project or find someone who can grow with your team.'],
  ['Enterprise teams', 'Hire for a precise brief', 'Give recruiters and hiring managers a shared view of the work, decisions and experience that matter for each role.'],
];
const hiringQuestions = [
  ['What does Kufuo check?', 'Our team checks each professional’s ID and reviews their experience and interview before they can apply.'],
  ['Can I hire for a single project?', 'Yes. Include the expected outcome, deadline, time commitment and budget so professionals can judge whether the project fits their schedule.'],
  ['Who decides which candidates to interview?', 'Your team chooses who moves forward. You can ask applicants about specific responsibilities, run a technical assessment and check references before making an offer.'],
  ['How much does hiring cost?', 'Fees depend on the hiring arrangement. Ask for a written breakdown of fees, compensation and payment terms before you commit.'],
];

export function Companies({path}) {
  const {inquiries, hiring:canPost} = useIntake();
  const [title, intro] = pages[path];
  return <div className="audience companies">
    <section className="company-film">
      <Film name="recruitment" label="Colleagues working through a brief together"/>
      <div><span className="site-kicker">For companies</span>
        <h1>{title}</h1><p>{intro}</p>
        <div className="company-actions">
          <Action link={canPost ? ['Create company profile','/company/signup'] : inquiries ? sales : hiring}/>
          {(canPost || inquiries) && <More href={hiring[1]}>{hiring[0]}</More>}
        </div>
      </div>
    </section>
    <section className="company-value audience-inner">
      <h2>Spend less time screening.<br/>More time getting to know people.</h2>
      <div>{advantages.map(([icon, heading, copy])=>
        <article key={heading}><img src={icon} width="64" height="58" alt=""/><h3>{heading}</h3><p>{copy}</p></article>)}</div>
    </section>
    <section className="talent-spread">
      <div className="talent-pair"><Photo id="36706460"/><Photo id="5214959"/></div>
      <div><span className="site-kicker">Your company profile</span>
        <h2>Give people a reason to apply.</h2>
        <p>Tell professionals what your team does and who you serve. Your company profile appears on every job you post, so candidates know who they’d be working with.</p>
        {canPost && <More href="/company/signup">Set up your company profile</More>}
      </div>
    </section>
    <section className="company-path audience-inner">
      <div><h2>From profile to hire</h2><More href={hiring[1]}>See the hiring process</More></div>
      <ol>{[
        ['Create your company profile', 'Introduce your company once. Use the same profile for every role you post.'],
        ['Post a job', 'Describe the work, required skills, location, hours and pay. Review the listing before you publish.'],
        ['Review applications', 'Professionals with approved profiles apply directly. Choose who you want to meet.'],
        ['Make an offer', 'Interview your finalists, check the requirements for the role and agree on terms.'],
      ].map(([label,text],i)=><li key={label}><span>0{i+1}</span><div><h3>{label}</h3><p>{text}</p></div></li>)}</ol>
    </section>
    <section className="company-review">
      <Photo id="36765622"/>
      <div><span className="site-kicker">Our vetting process</span><h2>See the decisions behind the results.</h2>
        <p>See what someone was responsible for, which trade-offs they faced and how their choices shaped the outcome of a project.</p>
        <More href={vetting[1]}>See what we review</More></div>
    </section>
    <section className="company-teams audience-inner">
      <h2>Hiring at every stage</h2>
      <div>{teamNeeds.map(([label,heading,text])=>
        <article key={label}><span>{label}</span><h3>{heading}</h3><p>{text}</p></article>)}</div>
    </section>
    <Questions title="Questions about hiring?" items={hiringQuestions}/>
    <Invitation title="Ready to build your team?" link={canPost ? postingLink : inquiries ? sales : hiring}/>
  </div>;
}

const stages = [
  ['Create your company profile', 'Use your work email to set up a profile. Introduce your team and describe what you do. Your company name and introduction appear on each job post. Your email stays private.'],
  ['Post the opportunity', 'Describe the responsibilities, hours, location and pay. Make the scope clear so professionals can decide whether to apply. Preview the job as applicants will see it, then publish it from Jobs in your dashboard.'],
  ['Choose who to meet', 'Review applications from approved professionals. Compare their contributions to similar projects against the same requirements and select your shortlist.'],
  ['Interview and verify', 'Talk through the work together. Ask about the trade-offs that matter to your team and complete any reference, licensing or eligibility checks the role requires.'],
  ['Agree on the terms', 'Confirm responsibilities, compensation, payment dates and ownership of the work in writing. Set a start date and a point of contact before work begins.'],
];

export function Hiring({path}) {
  const {inquiries, hiring:canPost} = useIntake();
  const [title,intro] = pages[path];
  return <div className="audience hire-guide">
    <header className="audience-inner"><h1>{title}</h1><p>{intro}</p></header>
    <Photo id="9479834" alt="A hiring team in discussion" eager/>
    <section className="hire-steps audience-inner">
      <div><h2>From brief to offer</h2><p>Use these five steps to plan your next hire.</p>
        {canPost || inquiries ? <Action link={canPost ? postingLink : sales}/> : <InquiryButton/>}
      </div>
      <ol>{stages.map(([label,text],i)=>
        <li key={label}><span>0{i+1}</span><div><h3>{label}</h3><p>{text}</p>
          {i===2 && <More href={vetting[1]}>How we review profiles</More>}
        </div></li>)}</ol>
    </section>
  </div>;
}

export function Vetting({path}) {
  const [title,intro] = pages[path];
  return <div className="audience vetting-guide">
    <header className="audience-inner">
      <div><h1>{title}</h1><p>{intro}</p></div>
      <Film name="process" label="Two people comparing ideas on a glass board"/>
    </header>
    <section className="review-criteria audience-inner">
      <h2>What a reviewed profile tells you</h2>
      <dl>{[
        ['Experience', 'We look at the field, responsibilities and level of experience the professional describes. This helps you judge how closely their background fits your role.'],
        ['Individual contribution', 'We ask what the person did on a project, which constraints they faced and how they chose a course of action. That gives you a starting point for a deeper interview.'],
        ['Results', 'We look for a clear link between a decision and its outcome. Ask candidates how they measured success and what they would change.'],
      ].map(([label,copy])=><div key={label}><dt>{label}</dt><dd>{copy}</dd></div>)}</dl>
    </section>
    <section className="review-boundary">
      <div><h2>Who reviews applications?</h2><p>A Kufuo reviewer checks each professional’s ID and considers the interview alongside their profile. The reviewer decides whether to approve the profile.</p></div>
      <div><h2>What stays with your team?</h2><p>Profile approval covers the person’s submitted experience. Your team checks references, credentials, work eligibility and any requirements specific to the role before hiring.</p></div>
    </section>
    <Invitation title="Plan your next hire" link={hiring}/>
  </div>;
}
