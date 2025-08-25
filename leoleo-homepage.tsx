import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, ChevronRight, CheckCircle2, ShieldCheck, Timer, MessageSquare, BarChart3, Building2, Landmark, Handshake, FileText, Calculator, BookOpen, ArrowRight, Zap, Globe2, Target, TrendingUp, Users } from "lucide-react";

// --- Helper components ---
const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const Section = ({ id, title, subtitle, children, className = "" }) => (
  <section id={id} className={`py-16 sm:py-20 ${className}`}>
    <Container>
      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900"
        >
          {title}
        </motion.h2>
      )}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-3 text-lg text-gray-600"
        >
          {subtitle}
        </motion.p>
      )}
      <div className="mt-10">{children}</div>
    </Container>
  </section>
);

const PrimaryButton = ({ children, href = "#contact" }) => (
  <a
    href={href}
    className="inline-flex items-center gap-2 rounded-2xl bg-teal-700 px-5 py-3 text-white font-semibold shadow-lg shadow-teal-700/20 hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-300 transition"
  >
    {children}
  </a>
);

const SecondaryButton = ({ children, href = "#services" }) => (
  <a
    href={href}
    className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-teal-700 font-semibold border border-teal-200 hover:border-teal-300 hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-teal-200 transition"
  >
    {children}
  </a>
);

// --- Main Page ---
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-gray-900">
      {/* Top Bar */}
      <div className="bg-teal-900 text-white text-sm">
        <Container className="flex flex-col sm:flex-row items-center justify-between py-2 gap-2">
          <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> Compliant with Kenya Data Protection Act</p>
          <div className="flex items-center gap-4">
            <a href="tel:+254739624916" className="flex items-center gap-2 hover:underline"><Phone className="h-4 w-4"/> 0739 624 916</a>
            <a href="mailto:leocreditcontrol@gmail.com" className="flex items-center gap-2 hover:underline"><Mail className="h-4 w-4"/> leocreditcontrol@gmail.com</a>
          </div>
        </Container>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
        <Container className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-teal-700 flex items-center justify-center text-white font-bold">LL</div>
            <span className="font-extrabold tracking-tight text-xl">Leoleo Credit Control Ltd</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            <a href="#how" className="hover:text-gray-900">How it works</a>
            <a href="#services" className="hover:text-gray-900">Services</a>
            <a href="#roi" className="hover:text-gray-900">Impact</a>
            <a href="#resources" className="hover:text-gray-900">Resources</a>
            <a href="#about" className="hover:text-gray-900">About</a>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <SecondaryButton href="#services">Our Services</SecondaryButton>
            <PrimaryButton href="#contact">Book a consultation <ChevronRight className="h-4 w-4"/></PrimaryButton>
          </div>
          <a href="#contact" className="md:hidden inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-white font-semibold">
            Talk to us <ChevronRight className="h-4 w-4"/>
          </a>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <svg className="absolute -top-10 -right-10 h-72 w-72 text-teal-100" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M43.8,-66.4C56.8,-58.1,66.3,-46.1,73.5,-32.4C80.7,-18.8,85.6,-3.6,84.3,10.8C82.9,25.2,75.3,38.8,65.2,50.8C55.2,62.8,42.8,73.1,28.9,77.4C15,81.6,-0.4,79.7,-16.1,76.4C-31.7,73.1,-47.6,68.3,-59.8,58.3C-72.1,48.2,-80.7,32.9,-83.3,16.4C-85.9,0,-82.5,-17.8,-74.9,-32.7C-67.2,-47.7,-55.3,-59.9,-41.5,-68.3C-27.7,-76.7,-13.9,-81.3,0.1,-81.5C14.1,-81.6,28.2,-77.2,43.8,-66.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        <Container className="py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl sm:text-5xl font-extrabold tracking-tight"
              >
                Get Paid Faster in Kenya —
                <span className="block text-teal-700">Professional Debt Collection & Credit Control</span>
              </motion.h1>
              <p className="mt-5 text-lg text-gray-600 max-w-xl">
                We help Kenyan businesses reduce overdue invoices, improve cash flow, and recover debts professionally via Email, WhatsApp, and phone — fully compliant with Kenyan laws.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton href="#contact">Book a free consultation <ArrowRight className="h-4 w-4"/></PrimaryButton>
                <SecondaryButton href="#services">View our services</SecondaryButton>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2"><Timer className="h-4 w-4"/>Save up to 20 hrs/week</div>
                <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/>Data Protection Act compliant</div>
                <div className="flex items-center gap-2"><Zap className="h-4 w-4"/>M-Pesa ready</div>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: "Track", desc: "Monitor invoices & DSO across M-Pesa and bank transfers", icon: BarChart3 },
                  { title: "Remind", desc: "Friendly email, SMS & WhatsApp nudges in your brand tone", icon: MessageSquare },
                  { title: "Collect", desc: "Professional phone follow-ups by trained agents", icon: Phone },
                  { title: "Resolve", desc: "Negotiation & payment plans for win–win outcomes", icon: Handshake },
                ].map((card, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200 hover:shadow-md transition">
                    <card.icon className="h-6 w-6 text-teal-700"/>
                    <h4 className="mt-3 font-semibold">{card.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{card.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-xs text-gray-500 flex items-center gap-2"><Globe2 className="h-4 w-4"/> Serving Nairobi, Mombasa, Kisumu & nationwide</div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <Section
        id="how"
        title="How it works"
        subtitle="A simple, transparent 6‑step flow tailored for Kenyan businesses"
      >
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { step: "1", title: "Assess", desc: "We review your AR, terms & debtor risk" },
            { step: "2", title: "Track", desc: "Invoice ageing, promises-to-pay & DSO" },
            { step: "3", title: "Remind", desc: "Email, SMS & WhatsApp in your tone" },
            { step: "4", title: "Collect", desc: "Professional phone follow-ups" },
            { step: "5", title: "Resolve", desc: "Payment plans & dispute support" },
            { step: "6", title: "Report", desc: "Weekly insights & prevention tips" },
          ].map((s) => (
            <motion.div
              key={s.step}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm"
            >
              <div className="text-teal-700 font-extrabold text-xl">{s.step}</div>
              <div className="mt-2 font-semibold">{s.title}</div>
              <div className="text-sm text-gray-600 mt-1">{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section
        id="services"
        title="Our Services"
        subtitle="Comprehensive credit control and debt recovery solutions for Kenyan businesses"
        className="bg-slate-50"
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Debt Recovery */}
          <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-teal-600"/>
              <h3 className="text-xl font-bold text-gray-900">Debt Recovery</h3>
            </div>
            <p className="mt-4 text-gray-600">
              Professional recovery of overdue invoices and outstanding debts through ethical, compliant methods.
            </p>
            <ul className="mt-4 space-y-2">
              {[
                "Pre-legal demand letters",
                "Phone and email follow-ups",
                "WhatsApp and SMS reminders",
                "Payment plan negotiations",
                "Field visits when required",
                "Legal escalation support"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="h-4 w-4 text-teal-600 mt-0.5"/> {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-teal-700 font-semibold hover:underline">
              Learn more <ChevronRight className="h-4 w-4"/>
            </a>
          </div>

          {/* Credit Risk Advisory */}
          <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-blue-600"/>
              <h3 className="text-xl font-bold text-gray-900">Credit Risk Advisory</h3>
            </div>
            <p className="mt-4 text-gray-600">
              Strategic guidance to minimize bad debts and optimize your credit policies for sustainable growth.
            </p>
            <ul className="mt-4 space-y-2">
              {[
                "Credit policy development",
                "Customer credit assessments",
                "Risk scoring frameworks",
                "Terms & conditions review",
                "DSO analysis & benchmarking",
                "Collection process optimization"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5"/> {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-teal-700 font-semibold hover:underline">
              Learn more <ChevronRight className="h-4 w-4"/>
            </a>
          </div>

          {/* Outsourced Collections */}
          <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-purple-600"/>
              <h3 className="text-xl font-bold text-gray-900">Outsourced Collections</h3>
            </div>
            <p className="mt-4 text-gray-600">
              Complete accounts receivable management, allowing your team to focus on core business activities.
            </p>
            <ul className="mt-4 space-y-2">
              {[
                "Full AR portfolio management",
                "Dedicated account managers",
                "Real-time reporting & analytics",
                "Customer relationship preservation",
                "Compliance & audit trails",
                "Performance-based pricing"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5"/> {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-teal-700 font-semibold hover:underline">
              Learn more <ChevronRight className="h-4 w-4"/>
            </a>
          </div>
        </div>

        {/* Additional Services */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: MessageSquare, title: "Automated Reminders", desc: "Email, SMS & WhatsApp workflows that match your brand." },
            { icon: BarChart3, title: "AR Analytics", desc: "DSO, ageing, recovery rate & root-cause analysis." },
            { icon: Landmark, title: "Legal Support", desc: "Pre‑legal letters, demand notices & legal partner network." },
            { icon: ShieldCheck, title: "Compliance & DP", desc: "Kenya Data Protection Act & ethical collections." },
          ].map((c, i) => (
            <div key={i} className="rounded-2xl bg-white border border-slate-200 p-6 hover:shadow-md transition">
              <c.icon className="h-6 w-6 text-teal-600"/>
              <h4 className="mt-3 font-semibold">{c.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Impact / ROI */}
      <Section
        id="roi"
        title="Proven impact"
        subtitle="Real value for Kenyan SMEs, corporates & SACCOs"
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { kpi: "70%", label: "Faster recovery vs in‑house" },
            { kpi: "20 hrs/week", label: "Saved for finance teams" },
            { kpi: "30+ days", label: "Average DSO reduction" },
          ].map((s, i) => (
            <div key={i} className="rounded-2xl bg-white border border-slate-200 p-8 text-center shadow-sm">
              <div className="text-4xl font-extrabold text-teal-700">{s.kpi}</div>
              <div className="mt-2 text-gray-600">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl bg-teal-50 border border-teal-100 p-6">
          <div className="flex items-start gap-3 text-teal-900">
            <Calculator className="h-6 w-6"/>
            <p className="text-sm">
              Want a tailored estimate? Share your average monthly invoicing and debtor days, and we'll calculate potential savings in KES.
            </p>
          </div>
        </div>
      </Section>

      {/* Resources */}
      <Section
        id="resources"
        title="Resources for Kenyan teams"
        subtitle="Practical guides and templates you can use today"
        className="bg-slate-50"
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: FileText, title: "Debt Collection in Kenya — 2025 Guide", desc: "Understand the process, timelines & compliance." },
            { icon: BookOpen, title: "Email & WhatsApp Templates (EN/Swahili)", desc: "Ready‑to‑send reminders that get results." },
            { icon: BarChart3, title: "AR Playbook for SMEs", desc: "Policies, credit terms & prevention checklist." },
          ].map((r, i) => (
            <div key={i} className="rounded-2xl bg-white border border-slate-200 p-6 hover:shadow-md transition">
              <r.icon className="h-6 w-6 text-teal-700"/>
              <h3 className="mt-3 font-semibold text-lg">{r.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{r.desc}</p>
              <a href="#contact" className="mt-4 inline-flex items-center gap-1 text-teal-700 font-semibold">Get this resource <ChevronRight className="h-4 w-4"/></a>
            </div>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about" title="About Leoleo Credit Control Ltd" subtitle="Professional, ethical and results-driven credit control">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h4 className="font-semibold">Our approach</h4>
            <p className="mt-2 text-gray-600 text-sm">
              We combine technology and professional expertise to keep customer relationships intact while accelerating cash collections. Our team brings extensive Kenyan credit risk and debt recovery experience to every engagement.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              {[
                "Ethical, respectful contact approach",
                "Escalate only when necessary (pre‑legal → legal)",
                "Kenya Data Protection Act compliant",
                "Clear SLAs and transparent reporting",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 text-teal-600"/> {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-teal-50 to-blue-50 p-6">
            <h4 className="font-semibold">Industries we serve</h4>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {[
                "Retail & FMCG",
                "Manufacturing",
                "Professional services",
                "Healthcare",
                "NGOs & projects",
                "SACCOs & MFIs",
              ].map((t) => (
                <div key={t} className="rounded-xl bg-white border border-slate-200 px-4 py-3">{t}</div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section id="contact" title="Ready to reduce debtor days?" subtitle="Book a consultation to discuss your credit control needs">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <input className="rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-teal-200 outline-none" placeholder="Full name"/>
              <input className="rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-teal-200 outline-none" placeholder="Company"/>
              <input className="rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-teal-200 outline-none" placeholder="Work email"/>
              <input className="rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-teal-200 outline-none" placeholder="Phone (+254)"/>
              <select className="rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-teal-200 outline-none">
                <option>Monthly invoice volume</option>
                <option>Under KES 1M</option>
                <option>KES 1M – 10M</option>
                <option>Over KES 10M</option>
              </select>
              <select className="rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-teal-200 outline-none">
                <option>Average debtor days (DSO)</option>
                <option>Under 30 days</option>
                <option>30–60 days</option>
                <option>60–90 days</option>
                <option>90+ days</option>
              </select>
              <textarea className="sm:col-span-2 rounded-xl border border-slate-300 px-4 py-3 focus:ring-4 focus:ring-teal-200 outline-none" rows={4} placeholder="Tell us about your credit control challenges (optional)"></textarea>
              <button type="button" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-700 px-5 py-3 text-white font-semibold shadow-lg shadow-teal-700/20 hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-300 transition">
                Submit request <ChevronRight className="h-4 w-4"/>
              </button>
              <p className="sm:col-span-2 text-xs text-gray-500 mt-2">By submitting this form, you agree to our Terms and acknowledge our Privacy Policy.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h4 className="font-semibold">Contact</h4>
            <div className="mt-3 space-y-2 text-sm">
              <a href="tel:+254739624916" className="flex items-center gap-2 hover:underline"><Phone className="h-4 w-4"/> 0739 624 916</a>
              <a href="mailto:leocreditcontrol@gmail.com" className="flex items-center gap-2 hover:underline"><Mail className="h-4 w-4"/> leocreditcontrol@gmail.com</a>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              Mon–Fri: 8:30am – 5:30pm (EAT)
            </div>
            <div className="mt-6 rounded-xl bg-teal-50 border border-teal-100 p-4 text-sm text-teal-900 flex items-start gap-2">
              <ShieldCheck className="h-5 w-5"/> We treat your customer data with strict confidentiality and never contact them without your consent.
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-slate-200">
        <Container className="py-10 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-2xl bg-teal-700 flex items-center justify-center text-white font-bold">LL</div>
              <span className="font-extrabold">Leoleo Credit Control Ltd</span>
            </div>
            <p className="mt-3 text-gray-600">Professional debt collection and credit control services for Kenyan businesses.</p>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Company</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><a href="#about" className="hover:text-gray-900">About</a></li>
              <li><a href="#resources" className="hover:text-gray-900">Resources</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Services</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><a href="#services" className="hover:text-gray-900">Debt Recovery</a></li>
              <li><a href="#services" className="hover:text-gray-900">Credit Risk Advisory</a></li>
              <li><a href="#services" className="hover:text-gray-900">Outsourced Collections</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Legal</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-gray-900">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gray-900">Terms of Service</a></li>
            </ul>
          </div>
        </Container>
        <div className="border-t border-slate-200">
          <Container className="py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
            <p>© {new Date().getFullYear()} Leoleo Credit Control Ltd. All rights reserved.</p>
            <p className="mt-2 sm:mt-0">Made in Kenya • EAT (UTC+3)</p>
          </Container>
        </div>
      </footer>
    </div>
  );
}