import { postingPath } from './pages';
import { useState } from 'react';
import { submitIntake, useIntake } from './intake';

export function ContactUs() {
  const { messages, inquiries, hiring } = useIntake();
  const [status, setStatus] = useState('ready');
  async function send(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus('sending');
    try {
      await submitIntake('/api/messages', data);
      setStatus('received');
    } catch {
      setStatus('error');
    }
  }
  return <section className="sales">
    <div><h1>Contact us</h1>
      <p>Ask about your application, an interview or how Kufuo handles your information.</p>
      {hiring && <p>Ready to hire? <a href={postingPath}>Post a job</a></p>}
      {inquiries && <p>Questions about hiring? <a href="/contact">Contact sales</a></p>}
    </div>
    {!messages ? <div><h2>Need help?</h2><p>Visit the <a href="/help">help center</a> for guidance. If you’ve received an invitation from Kufuo, you can reply to the sender with questions.</p></div> :
      status === 'received' ? <div role="status"><h2>Message received</h2><p>Thank you for contacting Kufuo. We’ll use the email you provided for any follow-up.</p></div> :
      <form onSubmit={send}>
        <label>Full name<input required name="name" autoComplete="name" maxLength={100} pattern=".*\S.*"/></label>
        <label>Email address<input required name="email" type="email" autoComplete="email" maxLength={254}/></label>
        <label className="wide">Topic<select name="topic">
          <option>General question</option><option>Application support</option><option>Interview support</option>
          <option>Privacy and data</option><option>Security concern</option>
        </select></label>
        <label className="wide">Message<textarea required name="message" maxLength={3000} rows={5}
          onInput={e=>e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please enter your message.')}/></label>
        <small className="wide">Leave out passwords, identity documents and confidential details. <a href="/privacy">Privacy notice</a></small>
        {status === 'error' && <p className="wide" role="alert">We couldn’t confirm receipt. Please try again.</p>}
        <button className="button primary wide" disabled={status==='sending'}>{status==='sending'?'Sending…':'Send message'}</button>
      </form>}
  </section>;
}
