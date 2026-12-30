export function KufuoLogo({ decorative = false }) {
  return <span className="kufuo-logo">
    <img src="/assets/kufuo-mark.svg" width="887" height="1024" alt={decorative ? '' : 'Kufuo'} />
  </span>;
}
