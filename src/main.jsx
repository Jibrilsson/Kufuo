import React, { useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import { articles, pages, publicDestination, serviceBookmarks } from './site/pages';
import { publicFallback } from './access';
import './styles.css';

function Root() {
  const [url, setUrl] = useState(() => new URL(location.href));
  useLayoutEffect(() => {
    const update = () => setUrl(new URL(location.href));
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  const requested = url.pathname.replace(/\/+$/, '') || '/';
  const target = requested === '/apply' ? '/experts/how-it-works'
    : requested === '/enterprise' && Object.hasOwn(serviceBookmarks,url.hash)
    ? serviceBookmarks[url.hash] : publicDestination(requested, false, false);
  const [destination, anchor] = publicFallback(target, false).split('#');
  const route = Object.hasOwn(pages,destination) || Object.hasOwn(articles,destination) ? destination : '/';
  useLayoutEffect(() => {
    if (route !== requested) history.replaceState(null, '', anchor ? route + '#' + anchor : route);
    const id = anchor || url.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({behavior:'instant'});
  }, [route, requested, url, anchor]);
  return <App path={route}/>;
}

createRoot(document.getElementById('root')).render(<Root/>);
