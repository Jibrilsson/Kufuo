import { useEffect, useRef, useState } from 'react';
import { CaretDown, List, X } from '@phosphor-icons/react';
import { KufuoLogo } from '../KufuoLogo';
import { accountsEnabled } from '../access';
import { articles, groupNames, postingPath } from './pages';
import { useJoin } from './intake';
import './navigation.css';

const features = {
  Enterprise: ['For companies', 'What a vetted profile tells you', 'See what our team reviews and which hiring decisions stay with you.', '/enterprise/vetting', '3932229'],
  Experts: ['Interview guide', 'What to expect in an interview', 'Learn what to expect, how to prepare and who reviews your answers.', '/experts/interview', 'interview'],
};

function Feature({group, close}) {
  const [label, title, copy, url, image] = features[group];
  return <a className="nav-feature" href={url} onClick={close}>
    <img src={'/assets/media/' + image + '.jpg'} width="144" height="144" alt=""/>
    <span><small>{label}</small><strong>{title}</strong><span>{copy}</span></span>
  </a>;
}

export function Header({path, groups}) {
  const [open,setOpen] = useState(null);
  const [mobile,setMobile] = useState(false);
  const [scrolled,setScrolled] = useState(window.scrollY > 8);
  const header = useRef(null);
  const menu = useRef(null);
  const toggles = useRef({});
  const pending = useRef(null);
  const touch = useRef(false);
  const join = useJoin();
  const application = path === '/apply';
  const posting = path === postingPath || path === '/app' || path.startsWith('/app/');
  const secondary = path.startsWith('/enterprise') && join[1]==='/signup' && groups.Enterprise.some(([,url])=>url==='/company') ? ['Company sign in','/company'] : accountsEnabled || join[1]==='/signup' ? ['Log in','/login'] : path === join[1] ? ['Application help','/help?topic=Applying'] : join;
  const transparent = (path === '/' || path === '/experts') && !scrolled && !open && !mobile;
  const close = () => {clearTimeout(pending.current);setMobile(false);setOpen(null);};

  function trigger(name) {
    return toggles.current[name].querySelector(mobile ? 'button' : 'a');
  }

  function show(name) {
    clearTimeout(pending.current);
    const group = toggles.current[name];
    header.current.style.setProperty('--link-start', group.offsetLeft + 'px');
    setOpen(name);
  }
  useEffect(() => {
    const breakpoint = matchMedia('(max-width: 800px)');
    const scroll = () => setScrolled(window.scrollY > 8);
    const outside = e => { if (!header.current.contains(e.target)) close(); };
    const resize = () => { if (!breakpoint.matches) setOpen(null); };
    scroll();
    document.addEventListener('pointerdown',outside);
    window.addEventListener('scroll',scroll,{passive:true});
    window.addEventListener('resize',resize);
    breakpoint.addEventListener('change',close);
    return () => {
      clearTimeout(pending.current);
      document.removeEventListener('pointerdown',outside);
      window.removeEventListener('scroll',scroll);
      window.removeEventListener('resize',resize);
      breakpoint.removeEventListener('change',close);
    };
  },[]);
  useEffect(()=>{
    function escape(e) {
      if (e.key !== 'Escape') return;
      clearTimeout(pending.current);
      if (open) {
        trigger(open).focus();
        setOpen(null);
      } else if (mobile) {
        close();
        menu.current.focus();
      }
    }
    document.addEventListener('keydown',escape);
    return ()=>document.removeEventListener('keydown',escape);
  },[open,mobile]);

  function actions() {
    if (posting) return <a className="button" href="/contact-us">Contact Us</a>;
    if (application) return <a className="button" href="/help?topic=Applying" target="_blank" rel="noopener" onClick={close}>Get help</a>;
    return <>
      <a className="button" href={secondary[1]} onClick={close}>{secondary[0]}</a>
      <a className="button primary" href="/contact-us" onClick={close}>
        Contact Us
      </a>
    </>;
  }

  return <header ref={header} className="header" data-overlay={transparent} data-line={scrolled || !!open || mobile}
      onPointerLeave={e=>{if (e.pointerType === 'mouse' && !mobile && !header.current.querySelector('.nav-panel :focus-visible')) setOpen(null);}}
      onBlur={e=>{if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();}}>
      <a className="brand" href="/" aria-label="Kufuo home" aria-current={path==='/'?'page':undefined}
        onPointerEnter={()=>setOpen(null)} onClick={close}><KufuoLogo/></a>
      <button ref={menu} className="mobile-menu" aria-label={mobile?'Close navigation':'Open navigation'}
        aria-expanded={mobile} aria-controls="navigation" onClick={()=>mobile ? close() : setMobile(true)}>
        {mobile ? <X size={21}/> : <List size={23}/>}
      </button>
      <nav id="navigation" className="navigation" aria-label="Main navigation" data-mobile={mobile}>
        {Object.keys(features).map(name=>{
          const links = groups[name];
          const expanded = name === open;
          const selected = links.some(([,url])=>url===path || url===articles[path]?.parent) || (application && name==='Experts');
          const panelId = 'nav-' + name;
          return <div className="nav-group" data-active={selected} key={name} ref={el=>{toggles.current[name]=el;}}
            onPointerEnter={e=>{
              if (expanded || e.pointerType!=='mouse' || mobile || !matchMedia('(min-width:801px)').matches) return;
              // Allow a diagonal path to the feature without switching sections.
              pending.current=setTimeout(()=>show(name), open ? 120 : 40);
            }}
            onPointerLeave={()=>clearTimeout(pending.current)}
            onKeyDown={e=>{
              if ((e.key === 'ArrowDown' || e.key === ' ') && !mobile && !e.target.closest('.nav-panel')) {
                e.preventDefault();
                show(name);
                requestAnimationFrame(()=>document.getElementById(panelId)?.querySelector('a')?.focus());
              }
            }}
            onBlur={e=>{if (!mobile && expanded && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(null);}}>
            <a className="nav-link" href={links[0][1]} aria-controls={panelId} aria-expanded={expanded}
              aria-current={path === links[0][1] ? 'page' : undefined}
              onPointerDown={e=>{ touch.current=e.pointerType==='touch'; }}
              onClick={e=>{
                if (touch.current && !expanded && e.detail) {
                  e.preventDefault();
                  show(name);
                } else close();
                touch.current=false;
              }}>
              {groupNames[name]}<CaretDown size={14} aria-hidden="true"/>
            </a>
            <button className="nav-toggle" aria-controls={panelId} aria-expanded={expanded}
              onClick={()=>expanded ? setOpen(null) : show(name)}>
              {groupNames[name]}<CaretDown size={14} aria-hidden="true"/>
            </button>
            <div className="nav-panel" id={panelId} hidden={!expanded}>
              <ul>{links.map(([label,url])=><li key={url}>
                <a href={url} onClick={close} aria-current={path===url?'page':undefined}>{label}</a>
              </li>)}
              </ul>
              {expanded && !mobile && <Feature group={name} close={close}/>}
            </div>
          </div>;
        })}
        <a className="nav-link about-link" href="/about" aria-current={path==='/about'?'page':undefined}
          onFocus={()=>setOpen(null)} onPointerEnter={()=>setOpen(null)} onClick={close}>About Kufuo</a>
        {!application && !posting && <div className="mobile-auth">{actions()}</div>}
      </nav>
      <div className="header-actions" onPointerEnter={()=>setOpen(null)}>{actions()}</div>
    </header>;
}
