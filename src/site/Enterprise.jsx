import { useState } from 'react';
import { Chats, Images, Database, FileText } from '@phosphor-icons/react';
import { pages, services } from './pages';
import { Action, More, sales } from './Shared';
import { inquiriesEnabled } from '../access';

const contact = (path,brief) => !inquiriesEnabled ? sales : ['Contact sales','/contact?' + new URLSearchParams({service:path,...(brief ? {brief} : {})})];

function Deliverable({path}) {
  const [field, task, result] = services[path].example;
  return <section className="deliverable"><div><span className="site-kicker">Project example</span>
    <h2>{field}</h2></div><div><p>{task}</p><h3>What you’d get</h3><p>{result}</p></div>
  </section>;
}

export function Licensing({path}) {
  const [items, setItems] = useState([]);
  const types = [[FileText,'Documents'],[Database,'Structured records'],[Chats,'Conversations'],[Images,'Images']];
  return <div className="wrap">
    <section className="license">
      <div><h1>Data monetization</h1><p>{pages[path][1]}</p>
        <More href="#licensing-example">See a licensing example</More></div>
      <div className="scope"><h2>What do you want to license?</h2>
        <p>Select the types of material to include in your inquiry.</p>
        {types.map(([Icon,name]) => <label key={name}><Icon size={22}/>{name}<input type="checkbox" checked={items.includes(name)}
          onChange={e=>setItems(e.target.checked ? [...items,name] : items.filter(v=>v!==name))}/></label>)}
        <Action link={contact(path,items.length ? 'We would like to discuss licensing ' + items.join(', ').toLowerCase() + '.' : '')}/>
      </div>
    </section>
    <div id="licensing-example"><Deliverable path={path}/></div>
    <div className="licensing-notes">{services[path].steps.map(([name,text]) => <details key={name}><summary>{name}</summary><p>{text}</p></details>)}</div>
  </div>;
}
