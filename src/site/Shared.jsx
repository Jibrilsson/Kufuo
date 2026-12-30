import { ArrowDown, ArrowRight } from '@phosphor-icons/react';
import { inquiriesEnabled } from '../access';
export const sales = inquiriesEnabled ? ['Contact sales', '/contact'] : ['How hiring works', '/enterprise/how-hiring-works'];
export function More({href, children}) {
  return <a className="more-link" href={href}>{children}<ArrowRight size={18}/></a>;
}
export function Panel({title, copy, href}) {
  return <a className="route-panel" href={href}><h2>{title}<ArrowRight size={22}/></h2><p>{copy}</p></a>;
}
export function Action({ link, secondary }) {
  const Icon = link[1].startsWith('#') ? ArrowDown : ArrowRight;
  return <a className={secondary ? 'button' : 'button primary'} href={link[1]}>{link[0]}<Icon size={16}/></a>;
}
