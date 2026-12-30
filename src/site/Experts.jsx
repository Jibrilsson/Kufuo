import { useIntake, useJoin } from './intake';
import { useState } from 'react';
import { ArrowRight, ArrowLeft, Briefcase } from '@phosphor-icons/react';
import { Film, Photo } from './Media';
import { pages } from './pages';
import { guides } from './Guides';
import { Action, More } from './Shared';

import { Questions, Invitation } from './AudienceParts';

const proQuestions = [
  ['What kind of experience counts?', 'Tell us about work where you made a decision and saw the outcome. It can come from a full-time role, an independent project or work with a client.'],
  ['Can I join while I’m employed?', 'You can describe the hours you have available. Check your current commitments and any restrictions on outside work before applying for a role.'],
  ['What if I can’t share my work publicly?', 'Describe your part in the project, the options you considered and the outcome. Omit names, private files and commercially sensitive details.'],
  ['What happens after approval?', 'You can apply to available opportunities using your approved profile. Each company chooses whom to interview. Availability varies and approval doesn’t guarantee work.'],
];

export function Experts() {
  const [label,url] = useJoin();
  const {hiring} = useIntake();
  const join = [url === '/experts/how-it-works' ? label : hiring ? 'Create an account' : 'Apply to join', url];
  const [title, intro] = pages['/experts'];
  return <div className="audience professionals">
    <section className="expert-portrait">
      <Film name="experts" label="A professional working in natural light"/>
      <div><span className="site-kicker">For professionals</span><h1>{title}</h1>
        <p>{intro}</p><Action link={join}/>
        {hiring && <a className="member-entry" href="/app">Open dashboard <ArrowRight size={17}/></a>}
      </div>
    </section>
    <section className="pro-opening audience-inner">
      <h2>Get recognized for what you know.</h2>
      <p>The decision that saved a project can disappear into a single line on a résumé. Give it room. Show the problem you saw, the choice you made and the outcome you helped shape.</p>
    </section>
    <section className="pro-profile audience-inner">
      <Photo id="7222860" alt="A professional reviewing notes at her desk"/>
      <div><h2>One profile that travels with you.</h2>
        <p>Once we approve your profile, you can use it to apply to different companies without rewriting your work history.</p>
        <ul><li>Show the skills you want to use again.</li><li>Share how many hours you can commit.</li><li>Choose which companies hear from you.</li></ul>
      </div>
    </section>
    <section className="pro-choices">
      <Photo id="36713028"/>
      <div><span className="site-kicker">Choosing your next role</span>
        <h2>What do you want to work on next?</h2>
        <p>Take on a project with a clear finish line, advise a team on a decision or put your skills to work alongside new colleagues. Check the scope and schedule before you apply.</p>
      </div>
    </section>
    <section className="pro-fields audience-inner">
      <div><h2>Where does your expertise fit?</h2><More href="/experts/fields">All areas of expertise</More></div>
      <div>{[['Design',7109240],['Research',4032274],['Writing',37778746]].map(([name,id])=>
        <a key={name} href={'/experts/fields?' + new URLSearchParams({field:name})}>
          <Photo id={id}/><span>{name}<ArrowRight aria-hidden="true" size={20}/></span>
        </a>)}</div>
    </section>
    <section className="pro-journey audience-inner">
      <div><h2>Your path to a role</h2><More href="/experts/how-it-works">How it works</More></div>
      <ol>{[
        ['Build your profile', 'Choose your field and share a piece of work you’re proud of.'],
        ['Get reviewed', 'Take the AI interview and upload your ID. Our team reviews both alongside your profile.'],
        ['Apply directly', 'Once approved, choose available roles and apply to the companies behind them.'],
      ].map(([step,text],i)=><li key={step}><span>0{i+1}</span><div><h3>{step}</h3><p>{text}</p></div></li>)}</ol>
    </section>
    <section className="pro-interview">
      <div><span className="site-kicker">The interview</span><h2>Tell the story in your own words.</h2>
        <p>In the AI voice interview, you’ll talk through a real decision from your work. A member of our team reviews your answers.</p>
        <More href="/experts/interview">Read the interview guide</More>
      </div>
      <Film name="interview" label="A professional preparing for a remote interview"/>
    </section>
    <Questions title="Before you apply" items={proQuestions} link={['Visit the help center','/help']}/>
    <Invitation title="Put your experience to work." link={join}/>
  </div>;
}

export function Process() {
  const join = useJoin();
  return <div className="process wrap">
    <div><span className="site-kicker">Joining Kufuo</span><h1>How it works</h1>
      {join[1] === '/experts/how-it-works' ? <p>Applications are currently closed. Here’s how we review applications when the network is open.</p> :
        <><p>{pages['/experts/how-it-works'][1]}</p><Action link={join}/></>}
      <Film name="process" label="Colleagues comparing ideas at a whiteboard"/>
    </div>
    <ol>{guides['/experts/how-it-works'][1].map(([title,text],i) =>
      <li key={title}><span>0{i+1}</span><h2>{title}</h2><p>{text}</p>
        {i === 2 && <More href="/experts/interview">Read the interview guide</More>}
      </li>)}</ol>
  </div>;
}

export function InterviewGuide() {
  const [title, intro] = pages['/experts/interview'];
  const [overview, stages] = guides['/experts/interview'];
  return <div className="prep wrap">
    <div className="guide-copy">
      <span className="site-kicker">Interview guide</span>
      <h1>{title}</h1><p>{intro}</p>
      <Film name="interview" label="Preparing earphones for a remote interview"/>
      <section>
        <h2>How to prepare</h2>
        <p>Think about a decision you made at work. Be ready to explain your role, the alternatives you weighed and how you judged the outcome.</p>
      </section>
      <section>
        <h2>What you can share</h2>
        <p>You can explain your role, the options you considered and the outcome without naming clients or sharing private documents.</p>
      </section>
      <section>
        <h2>Equipment and privacy</h2>
        <p>Voice interviews use a microphone and speakers or headphones. Check your camera during setup. The setup screen explains how audio and transcripts are used before the interview starts.</p>
        <More href="/help?topic=Interviews">Interview FAQs</More>
      </section>
    </div>
    <aside aria-labelledby="interview-overview">
      <h2 id="interview-overview">{overview}</h2>
      <ol className="interview-stages">
        {stages.map(([heading, description], index) =>
          <li key={heading}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div><h3>{heading}</h3><p>{description}</p></div>
          </li>
        )}
      </ol>
    </aside>
  </div>;
}

export function Opportunities() {
  const join = useJoin();
  return <section className="openings wrap">
    <h1>Explore opportunities</h1>
    <div className="listing">
      <div><h2>Public projects</h2><More href="/experts/fields">Browse fields</More></div>
      <section><Briefcase size={43} weight="duotone"/><h3>No public listings right now</h3>
        <p>You can still share your skills and availability. We’ll email you when a project fits your experience.</p><Action link={join}/>
      </section>
    </div>
    <More href="/careers">Looking for a role on the Kufuo team?</More>
  </section>;
}

const storyPhotos = [196646, 8036322, 7988087];
export function Stories() {
  const [index, setIndex] = useState(0);
  const items = guides['/experts/stories'][1];
  const [label, text, link] = items[index];
  const [field, title] = label.split(' · ');
  return <section className="stories-book wrap">
    <h1>Expert stories</h1><p>Three illustrative scenarios from the work of an AI reviewer.</p>
    <article className={'scene scene-' + index} aria-live="polite">
      <Photo className="scene-art" id={storyPhotos[index]}/>
      <div><span className="site-kicker">{field}</span><h2>{title}</h2><p>{text}</p>
        <More href={link || '/experts/fields'}>{link ? 'Try the Arabic exercise' : 'Explore related tasks'}</More>
      </div>
    </article>
    <nav aria-label="Story selection"><button aria-label="Previous story" onClick={() => setIndex((index + items.length - 1) % items.length)}><ArrowLeft/></button>
      {items.map(([name],i) => <button key={name} aria-pressed={index === i} onClick={() => setIndex(i)}>{name.split(' · ')[0]}</button>)}
      <button aria-label="Next story" onClick={() => setIndex((index + 1) % items.length)}><ArrowRight/></button>
    </nav>
  </section>;
}
