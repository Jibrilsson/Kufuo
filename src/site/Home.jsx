import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from '@phosphor-icons/react';
import { Photo, WorkFilm } from './Media';
import { useIntake, useJoin } from './intake';
import { postingPath } from './pages';
import { HowItWorks } from './HowItWorks';
import { Difference, Audiences, Expertise, Vetting, HomeFAQ, Link } from './HomeContent';
import './home.css';

export function Home() {
  const [applyLabel,applyUrl] = useJoin();
  const { inquiries, hiring } = useIntake();
  const findUrl = hiring ? postingPath : inquiries ? '/contact' : '/enterprise';
  const hiringLabel = hiring ? 'Post a job' : inquiries ? 'Talk to our team' : 'How hiring works';
  const joinLabel = applyUrl === '/experts/how-it-works' ? 'How to join' : 'Apply to join';
  const home = useRef(null);
  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', context => {
      context.add('reveal', element => {
        gsap.from(element.querySelectorAll('img'), {
          y: 20, opacity: 0, duration: .7, stagger: .14, ease: 'power2.out', clearProps: 'transform,opacity',
        });
      });
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            context.reveal(entry.target);
          }
        }
      });
      observer.observe(home.current.querySelector('.home-work ol'));
      return () => observer.disconnect();
    });
    return () => motion.revert();
  }, []);

  return <div className="home" ref={home}>
    <section className="hero experts" id="experts" aria-labelledby="home-title">
      <WorkFilm/>
      <div>
        <h1 id="home-title">Where expertise meets opportunity.</h1>
        <p>Kufuo connects companies with experienced professionals for consulting and project work.</p>
      </div>
      <div className="hero-actions">
        <a className="hero-action" href={applyUrl}>
          <h2>{applyLabel} <ArrowRight size={20} aria-hidden="true"/></h2>
          <p>Choose projects that fit your experience.</p>
        </a>
        <a className="hero-action" href={findUrl}>
          <h2>{hiring ? 'Post a job' : 'For companies'} <ArrowRight size={20} aria-hidden="true"/></h2>
          <p>{hiring ? 'Create your company profile and post a role.' : 'See how hiring works on Kufuo.'}</p>
        </a>
      </div>
    </section>

    <Difference/>
    <Audiences {...{applyUrl, findUrl, hiringLabel, joinLabel}}/>
    <Expertise/>
    <HowItWorks/>
    <Vetting/>

    <section id="about" className="home-mission">
      <Photo id="31844138" alt=""/>
      <div><span>Our mission</span>
        <h2>Talent is everywhere. Opportunity should be too.</h2>
        <Link href="/about">About Kufuo</Link>
      </div>
    </section>

    <HomeFAQ inquiries={inquiries} hiring={hiring}/>

    <section className="home-start">
      <h2>Let’s get to work.</h2>
      <div>
        <Link className="button" href={applyUrl}>{joinLabel}</Link>
        <Link href={findUrl}>{hiringLabel}</Link>
      </div>
    </section>
  </div>;
}
