import { inquiriesEnabled } from '../access';
import { useIntake } from './intake';
import { pages } from './pages';

const privacy = (canSubmitInquiry, messages, hiring) => [
  ['application', 'Your application', <>
    <p>We ask for your name, email, country, work authorization, field, experience and availability to understand which projects might suit you. Leave out bank details, identity documents and confidential information from past work.</p>
    <p>When we receive an application, a reviewer can record notes and a review status. We use your email to follow up about your application, an assessment or a possible match.</p>
  </>],
  ['interview', 'AI voice interviews', <>
    <p>Reading the <a href="/experts/interview">interview guide</a> does not activate your camera or microphone. If you choose to take a voice interview, the setup screen explains how the call works before you start.</p>
    <p>During the call, microphone audio goes to OpenAI to process your answers and generate follow-up questions. The camera preview stays on your device. The interview system saves a transcript and summary locally for human review. Ending the call early can leave a partial transcript.</p>
  </>],
  ...(hiring ? [['verification','Professional accounts and identity review', <p>A session cookie keeps you signed in. After the interview, use the dedicated ID upload in your dashboard. Kufuo stores the image locally for a reviewer to check your identity. Once the reviewer approves your profile or requests a replacement, the uploaded image is removed. Your ID, interview transcript and summary are excluded from job applications.</p>],['job-applications','Applying to a job', <p>When you submit a job application, we share a copy of the name, email, field, experience, availability and work summary shown at confirmation with the company that posted the job. Its hiring team can review your application, exchange messages with you and schedule interviews. Withdrawing removes your application details, messages and scheduled interview from the dashboard. It cannot remove information the company has already saved separately.</p>],['hiring','Company profiles and job posts', <p>We store your company name, introduction, work email, password hash and jobs. A cookie keeps you signed in. Anyone with an open listing link can read the company name, introduction and job details. Your sign-in email stays private. Closing a job removes the listing from that link and keeps a record in your company profile.</p>]] : []),
  ...(canSubmitInquiry ? [['inquiries', 'Project inquiries', <p>The sales form saves your name, work email, organization, service selection, project description and submission time on the server that receives your request. We use these details to understand the work and discuss next steps. A short description is enough. Keep customer records, passwords and private datasets out of the form.</p>]] : []),
  ...(messages ? [['messages','Contacting Kufuo', <p>When you contact us, we save your name, email, topic, message and submission time to review your request and follow up.</p>]] : []),
  ['changes', 'Corrections and questions', <p>Check your information on the review screen before submitting. If you have an invitation or a message from Kufuo, reply to the sender to ask about a correction or removal. Identify the application or project by name and leave sensitive documents out of your message. See our <a href="/about#security">security guidance</a>.</p>],
];

const terms = [
  ['network', 'Applying to the network', <p>Apply for yourself and describe your experience, qualifications and availability accurately. Use an email address you control. Keep sign-in links and verification codes private. Applying puts you forward for consideration. It does not guarantee an interview, an assignment or income.</p>],
  ['assessment', 'Interviews and assessments', <p>If invited, follow the instructions for that assessment. Give your own answers and use only the tools the instructions allow. An AI interviewer can ask follow-up questions and prepare a summary. A person reviews your application and makes the decision. See <a href="/experts/how-it-works">how the process works</a>.</p>],
  ['materials', 'Work you share', <p>Only share material you have permission to use. When explaining a past project, remove names, client records and proprietary details. Keep private assessment questions and project files out of public posts.</p>],
  ['invitations', 'Project invitations', <p>You can decline an invitation. Before starting work, check the written project terms for the scope, deadlines, review process, compensation, payment schedule and rights to the work. Ask the project contact about anything unclear before you agree.</p>],
  ['business', 'For organizations', <p>{inquiriesEnabled ? <>Use the <a href="/contact">sales form</a> to describe the task and the expertise you need.</> : <>When discussing a project, describe the task and the <a href="/enterprise">expertise you need</a>.</>} An inquiry starts a discussion. It does not book experts, authorize the use of a dataset or commit either side to a project. Agree on the deliverables, costs and permitted uses in writing before work begins.</p>],
  ['information', 'Personal information', <p>Our <a href="/privacy">privacy notice</a> explains what happens to application details, interview answers and sales inquiries. Visit the <a href="/help">help center</a> for guidance on applying or preparing for a call.</p>],
];

export function Policy({ path }) {
  const [title, intro] = pages[path];
  const { inquiries, messages, hiring } = useIntake();
  const sections = path === '/privacy' ? privacy(inquiries, messages, hiring) : terms;
  return <article className="wrap policy">
    <header><h1>{title}</h1><p>{intro}</p></header>
    <div className="policy-body">
      <nav aria-label="On this page"><strong>On this page</strong>
        {sections.map(([id, heading]) => <a key={id} href={'#'+id}>{heading}</a>)}
      </nav>
      <div>{sections.map(([id, heading, body]) => <section id={id} key={id}>
        <h2>{heading}</h2>{body}
      </section>)}</div>
    </div>
  </article>;
}
