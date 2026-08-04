import { Mail, MapPin, MessageSquare } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = {
  title: "Contact",
  description: "Contact Yusra Home for furniture, styling, partnership, and showroom enquiries.",
};

export default function ContactPage() {
  return (
    <section className="section-space bg-cream">
      <div className="page-shell">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-taupe">Contact us</p>
          <h1 className="mt-5 font-display text-5xl leading-tight sm:text-7xl">Let’s create a space you love coming home to.</h1>
          <p className="mt-6 max-w-2xl leading-7 text-ink/60">Tell us what you are looking for. Our team will help with collection enquiries, room planning, and showroom visits.</p>
        </Reveal>
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal className="space-y-8">
            <div className="flex gap-4"><MapPin className="mt-1 shrink-0 text-gold" size={21} /><div><h2 className="font-display text-2xl">Visit</h2><p className="mt-1 text-sm leading-6 text-ink/55">Yusra Home showroom<br />Addis Ababa, Ethiopia</p></div></div>
            <div className="flex gap-4"><Mail className="mt-1 shrink-0 text-gold" size={21} /><div><h2 className="font-display text-2xl">Write</h2><p className="mt-1 text-sm leading-6 text-ink/55">Contact details will be published after verification.</p></div></div>
            <div className="flex gap-4"><MessageSquare className="mt-1 shrink-0 text-gold" size={21} /><div><h2 className="font-display text-2xl">Consult</h2><p className="mt-1 text-sm leading-6 text-ink/55">Furniture selection and room-planning enquiries are welcome.</p></div></div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-sm bg-ink p-6 text-cream shadow-soft sm:p-10">
            <form className="grid gap-6 sm:grid-cols-2">
              <label className="block text-xs font-semibold uppercase tracking-[0.15em]">First name<input className="field mt-2" name="firstName" autoComplete="given-name" required /></label>
              <label className="block text-xs font-semibold uppercase tracking-[0.15em]">Last name<input className="field mt-2" name="lastName" autoComplete="family-name" required /></label>
              <label className="block text-xs font-semibold uppercase tracking-[0.15em]">Email<input className="field mt-2" type="email" name="email" autoComplete="email" required /></label>
              <label className="block text-xs font-semibold uppercase tracking-[0.15em]">Phone<input className="field mt-2" type="tel" name="phone" autoComplete="tel" /></label>
              <label className="block text-xs font-semibold uppercase tracking-[0.15em] sm:col-span-2">I’m interested in<select className="field mt-2" name="interest" defaultValue=""><option value="" disabled>Select an option</option><option>Living room furniture</option><option>Dining furniture</option><option>Bedroom furniture</option><option>Styling guidance</option><option>Commercial enquiry</option></select></label>
              <label className="block text-xs font-semibold uppercase tracking-[0.15em] sm:col-span-2">Tell us about your space<textarea className="field mt-2 min-h-36 py-4" name="message" required /></label>
              <div className="sm:col-span-2"><button className="button-light w-full sm:w-auto" type="submit">Send enquiry</button><p className="mt-3 text-xs leading-5 text-cream/45">Demo form — submission handling will be connected when contact services are configured.</p></div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
