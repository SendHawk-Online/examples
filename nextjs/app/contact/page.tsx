import { sendContactMessage } from './actions'

export default function ContactPage() {
  return (
    <form action={sendContactMessage}>
      <input name="email" type="email" placeholder="Your email" required />
      <textarea name="message" placeholder="Your message" required />
      <button type="submit">Send</button>
    </form>
  )
}
