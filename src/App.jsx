import { KufuoLogo } from './KufuoLogo';
import { useEffect } from 'react';
import { groupNames, navigationGroups, legalLinks, contactPage, pages, articles } from './site/pages';
import { Home } from './site/Home';
import { PublicPage } from './site/PublicPage';
import './site/site.css';
import './site/enterprise.css';
import './site/audiences.css';

import { accountsEnabled } from './access';
import { Header } from './site/Navigation';
import { useIntake } from './site/intake';

function Footer({groups}) {
  return <footer className="section footer">
    <div className="footer-columns">{Object.entries(groups).map(([name, links]) =>
      <div key={name}><h2>{groupNames[name]}</h2>{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
    )}</div>
    <div className="footer-bottom">
      <div><KufuoLogo />© {new Date().getFullYear()}</div>
      <div>{legalLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        {accountsEnabled && <a href="/login">Log in</a>}<a href="#top">Back to top ↑</a></div>
    </div>
  </footer>;
}

export function App({ path }) {
  const { inquiries, hiring } = useIntake();
  const groups = navigationGroups(inquiries, hiring);
  const page = path === '/contact' ? contactPage : pages[path];
  const title = path==='/app' ? 'Professional dashboard' : path==='/app/applications' ? 'My applications' : path.startsWith('/app/opportunities') ? 'Opportunities' : path.startsWith('/jobs/') ? 'Job details' : path === '/apply' ? 'Apply to join' : articles[path]?.title ||
    Object.values(groups).flat().find(([, url]) => url === path)?.[0] || page?.[0];
  useEffect(() => {
    document.title = title ? title + ' · Kufuo' : 'Kufuo — Where expertise meets opportunity';
    document.querySelector('meta[name="description"]').content = articles[path]?.lead || page?.[1] ||
      'Kufuo connects companies with experienced professionals for consulting and project work. Find a specialist or apply to join the expert network.';
  }, [path, title, page]);
  return <div id="top">
    <a href="#main" className="skip-link">Skip to content</a>
    <Header path={path} groups={groups}/>
    <main id="main">
      {path === '/' ? <Home/> : <PublicPage key={path} path={path}/>}
    </main>
    <Footer groups={groups}/>
  </div>;
}
