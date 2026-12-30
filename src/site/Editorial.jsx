import { useJoin } from './intake';
import { ArrowRight, ShieldCheck, FileText, ClipboardText, VideoCamera, Briefcase } from '@phosphor-icons/react';
import { pages, articles } from './pages';
import { Exercise } from './Tools';
import { Film, Photo } from './Media';
import { Action, More, Panel, sales } from './Shared';

const timing = '/research/publications/task-design';
const intent = '/research/publications/arabic-intent';
const release = '/newsroom/expert-network';

export function About() {
  return <article className="wrap about-koufo">
    <header><h1>About Kufuo</h1><p>{pages['/about'][1]}</p></header>
    <div className="about-spread">
      <Photo id="6045081" alt="A desk in a sunlit office" eager/>
      <div>
        <section><h2>Why we started</h2>
          <p>A team can spend weeks searching its own contacts for someone who has solved a particular problem. Meanwhile, people with that experience may never hear about the work. We started Kufuo to connect them.</p>
        </section>
        <section id="mission"><h2>Our mission</h2>
          <p>We want people to be considered for what they can do. A reviewed profile gives professionals a way to show their work and helps companies recognize experience beyond a job title.</p>
        </section>
      </div>
    </div>
    <section className="delivery" id="security"><h2>Security</h2><div>
      <p>We limit initial requests to the information needed to review an application or understand a project. You can describe your experience without sharing client files, identity documents or bank details.</p>
      <p>Interview setup is separate from this website’s guide. Review the information about microphone access and transcripts before starting. For project inquiries, agree on data access and handling with the team before sharing sensitive material.</p>
      <More href="/privacy">Privacy notice</More>
    </div></section>
  </article>;
}

export function Careers() {
  return <div className="career">
    <div className="career-banner"><Photo id="36765622" eager/><div><h1>Careers at Kufuo</h1><p>{pages['/careers'][1]}</p><Action link={['View openings','#positions']}/></div></div>
    <section className="wrap" id="positions"><h2>Open positions</h2>
      <div><h3>No open staff positions right now</h3><p>Looking for project work as a subject specialist? You can apply to our expert network separately.</p>
        <More href="/experts">Explore expert work</More></div>
    </section>
  </div>;
}

export function Newsroom() {
  return <section className="wrap newsroom">
    <h1>Newsroom</h1>
    <a className="feature-news" href={release}><div><span className="site-kicker">Company update</span><h2>{articles[release].title}</h2>
      <p>{articles[release].lead}</p><strong>Read the story <ArrowRight/></strong></div>
      <Photo id="7078276" alt="Sunlight on a glass facade" eager/></a>
    <h2>More from Kufuo</h2>
    <nav><More href="/about#mission">Our mission</More><More href="/research/publications">Research publications</More><More href="/careers">Careers</More></nav>
  </section>;
}

export function Publications() {
  return <section className="wrap library">
    <header><h1>Research publications</h1><p>{pages['/research/publications'][1]}</p></header>
    <div>{[timing,intent].map((url,i) => <a key={url} href={url}>
      <Photo id={i ? 8036322 : 4032274} eager/>
      <span className="site-kicker">Methods note · {i ? 'Arabic language' : 'Benchmark design'}</span>
      <h2>{articles[url].title}<ArrowRight/></h2><p>{articles[url].lead}</p>
    </a>)}</div>
  </section>;
}

export function Benchmarks() {
  return <div className="wrap benchmarks">
    <nav><a href="/">Home</a> / Research / Benchmarks</nav>
    <header><h1>AI benchmarks</h1><p>{pages['/research/benchmarks'][1]}</p><Action link={sales}/></header>
    <h2>Task evaluation</h2><p>Try the scheduling task, then check your choice against the constraints.</p>
    <Exercise kind="scheduling"/>
    <More href={timing}>{articles[timing].title}</More>
    <Photo id="6755086" className="wide-photo" alt="Detail of a circuit board"/>
  </div>;
}

export function ArabicEvaluation() {
  return <div className="arabic-eval">
    <header><div><h1>Arabic AI evaluation</h1><p>{pages['/research/arabic'][1]}</p></div>
      <a href={intent}>Read the methods note <ArrowRight/></a>
    </header>
    <div className="arabic-source"><span>Original message · Gulf Arabic</span>
      <blockquote lang="ar" dir="rtl">خلّونا نأجّل الاجتماع لبعد الغداء إذا يناسبكم</blockquote>
    </div>
    <Exercise kind="arabic"/>
  </div>;
}

function ArticleText({article}) {
  return <div className="article-text">
    {article.sections.map(([title,text],i) => <section id={'part-'+i} key={title}>
      <h2>{title}</h2><p>{text}</p>
    </section>)}
    <Action link={article.next}/>
  </div>;
}
export function Article({path}) {
  const article = articles[path];
  const heading = <header>
    <a className="site-kicker" href={article.parent}>← {pages[article.parent][0]}</a>
    <h1>{article.title}</h1><p>{article.lead}</p>
  </header>;
  if (path === release) return <article className="update">{heading}
    <Photo id="3932229" alt="Colleagues reviewing a screen together" eager/>
    <ArticleText article={article}/></article>;
  if (path === intent) return <article className="language-note">{heading}
    <div><aside lang="ar" dir="rtl">ممكن تأجلون الموعد لبعد العصر؟</aside>
      <ArticleText article={article}/></div></article>;
  return <article className="research-note">{heading}
    <Photo id="6549627" className="note-photo" alt="Researchers working at library desks"/>
    <div><nav><strong>In this note</strong>{article.sections.map(([title],i) =>
      <a href={'#part-'+i} key={title}>{title}</a>)}</nav>
      <ArticleText article={article}/></div></article>;
}
