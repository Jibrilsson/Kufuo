import { createPortal } from 'react-dom';
import { useEffect, useId, useRef, useState } from 'react';
import { CheckCircle, DownloadSimple, X } from '@phosphor-icons/react';
import { submitIntake, useIntake } from './intake';
import { services } from './pages';
import { disciplines } from './disciplines';

const general = 'Other or multiple fields';

function downloadBrief(details) {
  const text = [details.service, '', details.message.trim()].join('\n');
  const file = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = file;
  link.download = 'Kufuo-project-brief.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(file), 1000);
}

export function InquiryForm({initial, brief = '', close, draft, onSaving}) {
  const { inquiries:canSubmitInquiry } = useIntake();
  const saved = draft?.current;
  const [state, setState] = useState('ready');
  const initialField = disciplines.some(item => item.name === initial) ? initial : general;
  const [service, setService] = useState(saved?.service ?? initialField);
  const [message, setMessage] = useState(saved?.message ?? brief);
  async function submit(event) {
    event.preventDefault();
    if (state === 'saving') return;
    const details = Object.fromEntries(new FormData(event.currentTarget));
    if (!canSubmitInquiry) { downloadBrief(details); return; }
    setState('saving');
    onSaving?.(true);
    try {
      await submitIntake('/api/inquiries',details);
      if (draft) draft.current = null;
      setState('saved');
    } catch {setState('error');}
    finally {onSaving?.(false);}
  }
  if (state === 'saved') return <div className="receipt" role="status">
    <CheckCircle size={42} color="var(--accent)"/><h2>Inquiry received</h2>
    <p>Thank you for sharing your hiring needs. We’ll follow up using your work email.</p>
    {close ? <button className="button" onClick={close}>Done</button> : <a className="button" href="/enterprise">Back to company overview</a>}
  </div>;
  return <form onSubmit={submit} onChange={e => {
    if (!draft) return;
    const values = Object.fromEntries(new FormData(e.currentTarget));
    if (e.target.name === 'service' && message === brief) {
      values.message = values.service === initialField ? brief : '';
    }
    draft.current = values;
  }}>
    {canSubmitInquiry && <>
      <label>Full name<input required name="name" defaultValue={saved?.name} autoComplete="name" pattern=".*\S.*" maxLength={100}/></label>
      <label>Work email<input required type="email" name="email" defaultValue={saved?.email} autoComplete="email" maxLength={254}/></label>
      <label>Organization<input required name="organization" defaultValue={saved?.organization} autoComplete="organization" pattern=".*\S.*" maxLength={150}/></label>
    </>}
    <label className={canSubmitInquiry ? '' : 'wide'}>Area of expertise
      <select name="service" value={service} onChange={e => {
        if (message === brief) setMessage(e.target.value === initialField ? brief : '');
        setService(e.target.value);
      }}>
        {disciplines.map(({name}) => <option key={name}>{name}</option>)}
        <option>{general}</option>
      </select>
    </label>
    <label className="wide">Hiring needs<textarea required name="message" rows={5} maxLength={3000}
      onInput={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please describe the role.')}
      value={message} onChange={e => setMessage(e.target.value)}
      placeholder="What will the person do, which skills matter and when do you need them to start?"/></label>
    <small className="wide">{canSubmitInquiry ?
      <>Leave out confidential data. We use your details to review the inquiry and follow up. <a href="/privacy" target="_blank" rel="noopener">Privacy notice</a></> :
      'Save a copy of your brief on this device. Downloading it does not send an inquiry to Kufuo.'}</small>
    {state === 'error' && <p role="alert" className="wide">We couldn’t save your inquiry. Your details are still here. Please try again.</p>}
    <button className="button primary wide" disabled={state === 'saving'}>{canSubmitInquiry ?
      (state === 'saving' ? 'Sending…' : 'Submit inquiry') :
      <>Download project brief <DownloadSimple size={17}/></>}</button>
  </form>;
}

function InquiryDialog({path, brief, onDismiss, draft}) {
  const { inquiries:canSubmitInquiry } = useIntake();
  const [saving,setSaving] = useState(false);
  const dialog = useRef();
  const id = useId();
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  function close() {dialog.current.close();}
  return <dialog className="sales inquiry-dialog" aria-labelledby={id} ref={dialog}
    onCancel={e => { if (saving) e.preventDefault(); }} onClose={e => { if (!e.currentTarget.open) onDismiss(); }}>
    <div className="inquiry-heading">
      <h2 id={id}>{canSubmitInquiry ? 'Contact sales' : 'Plan your project'}</h2>
      <button type="button" aria-label="Close" disabled={saving} onClick={close}><X size={22}/></button>
    </div>
    <InquiryForm initial={path} brief={brief} close={close} draft={draft} onSaving={setSaving}/>
  </dialog>;
}

export function InquiryButton({path, brief}) {
  const { inquiries:canSubmitInquiry } = useIntake();
  const draft = useRef(null);
  const [open,setOpen] = useState(false);
  return <>
    <button className="button primary" type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      {canSubmitInquiry ? (services[path]?.cta ?? 'Contact sales') : 'Download project brief'}
    </button>
    {open && createPortal(<InquiryDialog draft={draft} path={path} brief={brief} onDismiss={() => setOpen(false)}/>, document.body)}
  </>;
}
