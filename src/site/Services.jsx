import { ArrowRight } from '@phosphor-icons/react';
import { pages, services } from './pages';
import { useIntake } from './intake';
import { InquiryButton } from './Inquiry';
import { Film, Photo } from './Media';

function Discuss({path}) {
  const { inquiries } = useIntake();
  if (!inquiries) return <InquiryButton path={path}/>;
  return <a className="button primary" href={'/contact?' + new URLSearchParams({service:path})}>
    {services[path].cta} <ArrowRight size={16}/>
  </a>;
}

export function Enterprise({path}) {
  const [title, intro] = pages[path];
  const { inquiries } = useIntake();
  return <>
    <section className="enterprise-mast">
      <Photo id="9479834" alt="A team discussing their project around a table" eager/>
      <div><h1>{title}</h1><p>{intro}</p>
        {inquiries && <a className="button" href="/contact">Contact sales <ArrowRight size={17}/></a>}
      </div>
    </section>
    <section className="wrap offers" id="services" aria-label="Enterprise services">
      {Object.entries(services).map(([url,item])=>
        <a key={url} href={url}><h2>{item.name} <ArrowRight size={23}/></h2><p>{item.intro}</p></a>)}
    </section>
  </>;
}

export function HumanData({path}) {
  const [title, intro] = pages[path];
  const {steps,output} = services[path];
  return <article className="wrap training">
    <header className="data-title"><h1>{title}</h1><p>{intro}</p></header>
    <Photo id="9242823" className="training-photo" alt="Engineers working with electronic components" eager/>
    <ol className="method">{steps.map(([name,text])=><li key={name}><h2>{name}</h2><p>{text}</p></li>)}</ol>
    <section className="delivery"><h2>What you receive</h2><div><p>{output}</p><Discuss path={path}/></div></section>
  </article>;
}

export function Evaluation({path}) {
  const [title, intro] = pages[path];
  const {steps,output} = services[path];
  return <article className="wrap review-service">
    <header><h1>{title}</h1><p>{intro}</p>
      <Photo id="6775111" alt="Colleagues reviewing documents" eager/>
    </header>
    <div>{steps.map(([name,text])=><section key={name}><h2>{name}</h2><p>{text}</p></section>)}
      <section><h2>What you receive</h2><p>{output}</p><Discuss path={path}/></section>
    </div>
  </article>;
}

export function Recruitment({path}) {
  const [title, intro] = pages[path];
  const {steps,output} = services[path];
  return <article className="wrap sourcing">
    <header><h1>{title}</h1><p>{intro}</p></header>
    <div className="sourcing-body">
      <Film name="recruitment" label="A project team discussing their brief"/>
      <div><h2>How we find a match</h2>
        <ol>{steps.map(([name,text])=><li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
      </div>
    </div>
    <section className="delivery"><h2>Your shortlist</h2><div><p>{output}</p><Discuss path={path}/></div></section>
  </article>;
}
