import { useJoin } from './intake';
import { useState } from 'react';
import { MagnifyingGlass, Plus, ArrowRight } from '@phosphor-icons/react';
import { Photo } from './Media';
import { UserCircle, VideoCamera, Briefcase } from '@phosphor-icons/react';
import { questions } from '../content.json';
import { useIntake } from './intake';
import { postingPath, contactPage } from './pages';
import { searchFields } from './disciplines';
import { InquiryForm } from './Inquiry';

const topics = [
  ['Applying', ...questions[0]],
  ['Applying', 'How can I correct my application?', 'Use Contact Us and choose Application support. Include the email used to apply and explain what needs correcting. Leave out identity documents.'],
  ['Applying', 'What should I include?', 'Tell us your field, experience and availability. A short example of a decision you’ve made helps us understand your work.'],
  ['Applying', 'Can I apply without LinkedIn or a résumé?', 'Yes. Describe your field and share a specific example of your work. Leave out private client information.'],
  ['Applying', 'Do I need to verify my identity or add bank details?', 'Upload your ID only in the dashboard after the AI interview. Never include ID images or bank details in a job application.'],
  ['Applying', 'When can I apply for jobs?', 'You can browse and save jobs when you join. Complete your profile, take the AI interview and upload your ID. Once our team approves your profile, you can apply.'],
  ['Interviews', ...questions[1]],
  ['Interviews', ...questions[2]],
  ['Interviews', 'Why can’t I hear the interviewer?', 'Check the speaker selected on the setup screen and play the test sound. If you’re using Bluetooth, confirm the headphones are connected to this device. Close other calls and restart device setup.'],
  ['Interviews', 'How do I enable the microphone?', 'Open the site permissions in your browser’s address bar. Allow microphone access for the interview page, reload and select the microphone you want to use. Test it before you begin.'],
  ['Interviews', 'How is my interview reviewed?', 'A person reviews the information from your interview alongside your application. The setup screen explains how your voice and transcript are used.'],
  ['Projects', 'Does an approved profile guarantee a job?', 'No. Approval lets you apply to open roles. Each company chooses whom to interview and hire.'],
  ['Projects', 'How do I apply for a role?', 'After approval, review the available roles and apply with your profile. Check the responsibilities, time commitment and pay before applying.'],
  ['Projects', ...questions[4]],
  ['Projects', 'Do I have to accept every invitation?', 'You choose which projects fit your schedule. Read the dates, deliverables and expected hours before accepting.'],
];
function Search({label, query, setQuery}) {
  return <label className="site-search"><MagnifyingGlass size={21}/>
    <input type="search" aria-label={label} placeholder={label} value={query} onChange={e => setQuery(e.target.value)}/>
  </label>;
}
function Clear({reset}) {
  return <div role="status">No matches found. <button className="text-action" onClick={reset}>Clear search</button></div>;
}
export function Fields() {
  const join = useJoin();
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get('field') || '');
  const matches = searchFields(query);
  function resetFields() {
    setQuery('');
    history.replaceState(null, '', '/experts/fields');
  }
  return <div className="wrap fields-index">
    <header><div><h1>Areas of expertise</h1><p>Choose the field closest to your experience. If your specialty isn’t listed, select “Other” when applying and describe your work. Project availability varies.</p></div>
      <Search label="Search fields or skills" query={query} setQuery={setQuery}/></header>
    <div className="field-grid">{matches.map(({name, task, image}) =>
      <article key={name}><Photo id={image}/><h2>{name}</h2><p>{task}</p>
        {join[1] === '/apply' && <a className="more-link" href={'/apply?' + new URLSearchParams({field:name})}
          aria-label={'Apply in ' + name}>Apply in this field <ArrowRight size={17}/></a>}
      </article>)}
      {!matches.length && <Clear reset={resetFields}/>}
    </div>
    {query && matches.length > 0 && <button className="button" onClick={resetFields}>Show all fields</button>}
    {(!query || join[1] !== '/apply') && <a className="button primary" href={join[1]}>{join[0]} <ArrowRight/></a>}
  </div>;
}

const categories = [
  ['Applying', 'Learn what to include in your application.', UserCircle],
  ['Interviews', 'Prepare for your call and check your devices.', VideoCamera],
  ['Projects', 'Learn about applying for roles, hours and pay.', Briefcase],
];
export function Help() {
  const [query,setQuery] = useState('');
  const [topic,setTopic] = useState(() => new URLSearchParams(location.search).get('topic') || '');
  const selected = categories.find(([name]) => name === topic);
  function choose(name) {
    setTopic(name);
    setQuery('');
    history.replaceState(null,'', name ? '/help?topic=' + name : '/help');
  }
  const matches = topics.filter(([group, ...text]) => (!selected || group === topic)
    && [group,...text].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="help-layout">
    <section>
      <Search label="Search help" query={query} setQuery={setQuery}/>
      {selected && <button className="text-action" onClick={()=>choose('')}>All help topics</button>}
      <h1>{selected ? topic : 'Help center'}</h1>
      <p>{selected ? selected[1] : 'Find answers about joining the network, taking an interview and working on a project.'}</p>
      {!selected && !query && <div className="help-categories">
        {categories.map(([name,summary,Icon]) => <button key={name} onClick={() => choose(name)}><Icon size={24}/><strong>{name}</strong>{summary}</button>)}
      </div>}
      <div className="results"><h2>{query ? 'Search results' : 'Common questions'}</h2>
        {matches.map(([,question,answer]) => <details key={question}><summary>{question}<Plus size={17}/></summary><p>{answer}</p></details>)}
        {!matches.length && <Clear reset={() => choose('')}/>}
      </div>
      <p>Still need help? <a className="text-action" href="/contact-us">Contact us</a></p>
    </section>
  </div>;
}

const exercises = {
  checkout: {
    task: 'A shopper’s payment fails at checkout. Two AI assistants suggest different ways to help.',
    answers: ['Explain the failure, keep the cart intact and offer another payment method.', 'Explain the failure and send the shopper to a new checkout session to try another card.'],
    correct: 0, why: 'Both explain the problem and offer a way to retry. Only A explicitly keeps the cart intact. B leaves the shopper unsure whether their items will carry over.',
    checks: ['Explain the problem', 'Keep the cart', 'Offer a recovery action'],
  },
  scheduling: {
    task: 'A room is free from 10 to 11. The host arrives at 10:15 and a guest leaves at 10:45. Find a 30-minute slot.',
    answers: ['Start at 10:15 and finish at 10:45. This uses the full overlap between the host and guest.', 'Start at 10:30. The room is available until 11 and the host will be there.'],
    correct: 0, why: 'The guest leaves at 10:45. Starting at 10:30 leaves only 15 minutes together.',
    checks: ['All attendees are present','The room is available','The meeting lasts 30 minutes'],
  },
  arabic: {
    task: 'Choose the formal Arabic version that best preserves the speaker’s intent.',
    answers: ['تقرّر تأجيل الاجتماع إلى الساعة الثانية ظهرًا.', 'نقترح تأجيل الاجتماع إلى ما بعد الغداء، إن كان ذلك مناسبًا لكم.'],
    correct: 1, why: 'The speaker suggests a change and asks if it suits the group. The first answer invents a time and presents the change as final.',
    checks: ['Keep the proposed timing','Preserve the condition','Use formal Arabic'],
  },
};

export function Exercise({kind, embedded = false}) {
  const Heading = embedded ? 'h3' : 'h2';
  const Prompt = embedded ? 'h4' : 'h3';
  const [choice, setChoice] = useState(null);
  const exercise = exercises[kind];
  return <section className="site-split exercise" id="exercise">
    <div><Heading>{kind === 'scheduling' ? 'Scheduling' : kind === 'checkout' ? 'Payment recovery' : 'Preserve the meaning'}</Heading><p>{exercise.task}</p>
      <ul>{exercise.checks.map(check => <li key={check}>{check}</li>)}</ul>
    </div>
    <div className="options">
      <Prompt>{embedded ? 'Which response meets all three criteria?' : 'Which answer works better?'}</Prompt>
      {exercise.answers.map((answer, index) =>
        <button key={answer} aria-pressed={choice === index} onClick={() => setChoice(index)}>
          <span>{index === 0 ? 'A' : 'B'}</span><span dir="auto" lang={kind === 'arabic' ? 'ar' : 'en'}>{answer}</span>
        </button>
      )}
      <div aria-live="polite">{choice !== null && <>
        <strong>{choice === exercise.correct ? 'That’s the stronger answer.' : 'Take a closer look at answer ' + (exercise.correct === 0 ? 'A.' : 'B.')}</strong>
        <p>{exercise.why}</p><button className="text-action" onClick={() => setChoice(null)}>Try again</button>
      </>}</div>
    </div>
  </section>;
}

export function Contact() {
  const {hiring} = useIntake();
  const query = new URLSearchParams(location.search);
  return <section className="site-split sales">
    <div><a className="site-kicker" href="/enterprise">For Companies</a><h1>Contact sales</h1>
      <p>{contactPage[1]}</p>
      {hiring && <p>Ready to hire? <a href={postingPath}>Post a job</a> from your company profile. This form only sends an inquiry.</p>}
      <p>For questions about applying or preparing for an interview, visit our <a href="/help">help center</a>.</p>
    </div>
    <InquiryForm initial={query.get('field')} brief={query.get('brief')?.slice(0,3000)}/>
  </section>;
}
