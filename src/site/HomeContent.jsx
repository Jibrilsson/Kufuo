import { useState } from 'react';
import { ArrowRight, Plus } from '@phosphor-icons/react';
import { Film, Photo } from './Media';

const fields = [
  ['Software engineering', 36706460, 'Architecture, development and code review'],
  ['Design', 7109240, 'Product design, usability and accessibility'],
  ['Medicine', 5214959, 'Clinical practice and medical review'],
  ['Finance', 7567556, 'Financial analysis, forecasting and modeling'],
  ['Law', 8729814, 'Contracts, legal research and compliance'],
  ['Research', 4032274, 'Study design, methodology and data analysis'],
];

const questions = [
  ['Who can join Kufuo?', 'Professionals in a range of fields can apply. Tell us about work you’ve done, a decision you made and what changed as a result. If your specialty isn’t listed, choose Other on the application.'],
  ['Do I need a résumé or LinkedIn profile?', 'You can start with a description of your experience and a work example. Leave out client names, private documents and confidential details.'],
  ['Does everyone have an interview?', 'Yes. Before you can apply for jobs, complete the AI interview and upload your ID. Our team reviews both along with your profile.'],
  ['Does approval guarantee work?', 'Approval makes you eligible to apply for available opportunities. You decide which ones to pursue, and each company chooses whom to hire.'],
  ['What should a company include in a role description?', 'Describe the work, the skills it requires and what a successful outcome looks like. Include the expected hours, timeline and budget so professionals can decide whether to apply.'],
  ['Can we run our own interviews?', 'Yes. Kufuo reviews professionals before they join the network. Your team decides who moves forward and can run interviews or assessments specific to the role.'],
];

export function Link({href, children, className = 'home-link'}) {
  return <a className={className} href={href}>{children}<ArrowRight aria-hidden="true" size={18}/></a>;
}

export function Difference() {
  return <section className="home-difference home-wrap">
    <h2>The work behind the résumé.</h2>
    <p>Attract professionals who’ve solved a challenge like yours. Or let your best work open the door to your next role.</p>
  </section>;
}

export function Audiences({applyUrl, findUrl, hiringLabel, joinLabel}) {
  return <>
    <section className="home-companies home-wrap" id="enterprise">
      <Film name="teams" label="A team discussing a project brief and reviewing their work"/>
      <div className="audience-copy">
        <span className="home-label">For companies</span>
        <h2>Make the first interview count.</h2>
        <p>Post a role with a clear goal. Professionals with approved profiles apply directly, so you can focus your first conversation on how they’d tackle the work.</p>
        <Link href={findUrl}>{hiringLabel}</Link>
      </div>
    </section>
    <section className="home-professionals">
      <div className="audience-copy">
        <span className="home-label">For professionals</span>
        <h2>One profile.<br/>Multiple opportunities.</h2>
        <p>Tell us about a problem you solved and the difference you made. Once we approve your profile, you can use it to apply for roles that fit your interests and schedule.</p>
        <Link href={applyUrl}>{joinLabel}</Link>
      </div>
      <div className="professional-portraits" aria-hidden="true">
        <Photo id="8036322"/>
        <Photo id="7034386"/>
      </div>
    </section>
  </>;
}

export function Expertise() {
  const [active, setActive] = useState(0);
  const [field, , description] = fields[active];
  return <section className="home-fields home-wrap" aria-labelledby="fields-title">
    <div>
      <h2 id="fields-title">Explore expertise</h2>
      <div className="field-options" role="group" aria-label="Preview a field">
        {fields.map(([name], i) =>
          <button type="button" key={name} onPointerEnter={e => {
            if (e.pointerType === 'mouse') setActive(i);
          }} onClick={() => setActive(i)}
            aria-pressed={active === i} aria-controls="field-preview">
            {name}<ArrowRight aria-hidden="true" size={23}/>
          </button>)}
      </div>
      <Link href="/experts/fields">Explore all fields</Link>
    </div>
    <a id="field-preview" href={'/experts/fields?' + new URLSearchParams({field})}>
      {fields.map(([name, image], i) => <Photo className={i === active ? 'is-current' : ''} key={name} id={image}/>)}
      <div aria-live="polite" aria-atomic="true">
        <span>{field} <ArrowRight aria-hidden="true" size={22}/></span>
        <p>{description}</p>
      </div>
    </a>
  </section>;
}

export function Vetting() {
  return <section className="home-vetting home-wrap">
    <div>
      <span className="home-label">The vetting process</span>
      <h2>What we look for</h2>
      <dl>
        <dt>Relevant experience</dt>
        <dd>What work have you done in your field, and which parts were you responsible for?</dd>
        <dt>Professional judgment</dt>
        <dd>How did you weigh your options, and what led you to choose one approach over another?</dd>
        <dt>Results</dt>
        <dd>What changed because of your work, and how did you know it was successful?</dd>
      </dl>
      <Link href="/experts/interview">Read the interview guide</Link>
    </div>
    <Photo id="5325018" alt="Two colleagues reviewing work together"/>
  </section>;
}

export function HomeFAQ({inquiries,hiring}) {
  return <section className="home-questions home-wrap" aria-labelledby="questions-title">
    <div>
      <h2 id="questions-title">Frequently asked questions</h2>
      <Link href="/help">Visit the help center</Link>
    </div>
    <div>
      {(hiring || inquiries) && <details>
        <summary>How do I start hiring with Kufuo?<Plus size={21} aria-hidden="true"/></summary>
        {hiring ? <p><a href="/company/signup">Create a company profile</a> to open your dashboard. When you’re ready, choose Post a job and review the details before publishing. You can use the same profile for future roles.</p> : <p><a href="/contact">Contact our team</a> with the role and the skills you need. We’ll follow up about the next steps. Sending an inquiry doesn’t publish a job.</p>}
      </details>}
      {questions.map(([question, answer]) =>
      <details key={question}>
        <summary>{question}<Plus size={21} aria-hidden="true"/></summary>
        <p>{answer}</p>
      </details>)}</div>
  </section>;
}
