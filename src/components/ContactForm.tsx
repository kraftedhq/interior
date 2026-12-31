'use client';

const field = 'mt-2 w-full border border-[#85857f] bg-white px-4 py-3 text-base';

export default function ContactForm() {
  // No backend yet: this opens a pre-filled email in the visitor's mail app.
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
    window.location.href = `mailto:hello@xtianarchitects.com?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={send} className="space-y-5 bg-[#f3f3f2] p-6 md:p-10">
      <label className="block">
        Name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="block">
        Message
        <textarea name="message" required rows={6} className={field} />
      </label>
      <button
        type="submit"
        className="bg-[#1a1a19] px-6 py-3.5 text-sm font-medium text-white uppercase hover:bg-[#3a3a37]">
        Open email to send ↗
      </button>
    </form>
  );
}
