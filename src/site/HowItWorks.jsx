import brief from './icons/define.svg';
import network from './icons/connect.svg';
import discuss from './icons/collaborate.svg';
import './how-it-works.css';

const steps = [
  [brief, 'Companies post a role', 'The hiring team sets out the responsibilities, required skills and time commitment.'],
  [network, 'Professionals apply', 'People with approved profiles choose which roles to pursue and apply directly.'],
  [discuss, 'Both sides decide', 'Companies invite candidates to talk. Together they agree on the work, timing and pay.'],
];

export function HowItWorks() {
  return <section className="home-work" aria-labelledby="how-title">
    <h2 id="how-title">How it works</h2>
    <ol>{steps.map(([image, title, text]) =>
      <li key={title}>
        <img src={image} width="98" height="88" alt=""/>
        <h3>{title}</h3>
        <p>{text}</p>
      </li>)}</ol>
  </section>;
}
