import { Plus } from '@phosphor-icons/react';
import { Action, More } from './Shared';

export function Questions({items, title, link}) {
  return <section className="audience-faq audience-inner">
    <div><h2>{title}</h2>{link && <More href={link[1]}>{link[0]}</More>}</div>
    <div>{items.map(([question, answer]) =>
      <details key={question}>
        <summary>{question}<Plus size={21} aria-hidden="true"/></summary>
        <p>{answer}</p>
      </details>)}</div>
  </section>;
}

export function Invitation({title, link}) {
  return <section className="audience-invite">
    <h2>{title}</h2>
    <Action link={link}/>
  </section>;
}
