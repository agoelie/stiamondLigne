import { ArrowRight, Shield, Zap, Smartphone, CreditCard, Star, CheckCircle2, TrendingUp, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="absolute top-0 w-full z-50 border-b border-white/10 bg-slate-950/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="text-white font-bold text-xl leading-none">N</span>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">NexusBank</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#loans" className="hover:text-white transition-colors">Loans</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors hidden sm:block">
              Log in
            </Link>
            <Link to="/dashboard" className="bg-white text-slate-950 hover:bg-slate-100 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Open Account
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/abstract-dark/1920/1080?blur=10')] opacity-20 mix-blend-overlay bg-cover bg-center"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-pulse"></span>
            The future of banking is here
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8 leading-[1.1]">
            Banking, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">evolved.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience seamless global transfers, instant virtual cards, and smart loans. Take complete control of your financial life in one beautiful app.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-semibold text-lg transition-all flex items-center justify-center backdrop-blur-sm">
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">Everything you need to manage your money</h2>
            <p className="text-lg text-slate-600">No hidden fees, no branch visits. Just powerful financial tools right in your pocket.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: CreditCard, title: 'Virtual Cards', desc: 'Generate single-use or multi-use virtual cards instantly for secure online shopping.' },
              { icon: Zap, title: 'Instant Transfers', desc: 'Send money to anyone, anywhere in the world in seconds with zero markup on exchange rates.' },
              { icon: Shield, title: 'Bank-grade Security', desc: 'Your money is protected by industry-leading encryption and biometric authentication.' },
              { icon: TrendingUp, title: 'Smart Analytics', desc: 'Track your spending habits automatically with AI-driven categorization and insights.' },
              { icon: Globe, title: 'Global Spending', desc: 'Spend abroad like a local. We automatically convert your balance at the real exchange rate.' },
              { icon: Smartphone, title: 'Mobile First', desc: 'A beautifully designed mobile experience that puts your entire financial life at your fingertips.' },
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-900/5 transition-all group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-200 text-indigo-600 mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Features Section */}
      <section id="loans" className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6">
                Fair & Transparent
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                Need a boost? <br />
                <span className="text-slate-400">We've got you covered.</span>
              </h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                Get access to personal loans with competitive rates and flexible repayment terms. No paperwork, no waiting in line. Just instant decisions.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'Approval decisions in under 2 minutes',
                  'Interest rates starting from 4.5% APR',
                  'Flexible terms from 6 to 60 months',
                  'No early repayment fees, ever'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 hover:bg-slate-100 rounded-full font-semibold transition-colors">
                Check your rate <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-indigo-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl">
                <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-700">
                  <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Approved Amount</p>
                    <p className="text-4xl font-bold text-white">$15,000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-sm font-medium mb-1">Interest Rate</p>
                    <p className="text-2xl font-bold text-emerald-400">5.2%</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">Monthly Payment</span>
                      <span className="text-white font-medium">$452.30</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div className="bg-indigo-500 h-2 rounded-full w-1/3"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Funds Available</p>
                        <p className="text-xs text-slate-400">Ready to transfer</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors">
                      Accept Loan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">Loved by thousands</h2>
            <p className="text-lg text-slate-600">Don't just take our word for it. Here's what our users have to say.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Jenkins', role: 'Freelance Designer', text: 'The virtual cards feature is a game-changer for managing my software subscriptions. NexusBank is beautifully designed and incredibly fast.' },
              { name: 'Michael Chen', role: 'Small Business Owner', text: 'I applied for a business expansion loan and had the funds in my account the same day. The transparency and speed are unmatched.' },
              { name: 'Elena Rodriguez', role: 'Digital Nomad', text: 'Zero fees on international transfers means I save hundreds of dollars every month while traveling. Best banking app I have ever used.' }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-slate-700 mb-8 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt={testimonial.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/noise/1920/1080')] opacity-[0.03] mix-blend-overlay"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">Ready to take control?</h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Join over 2 million customers who have already upgraded their financial life. Open an account in minutes.
          </p>
          <Link to="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 hover:bg-slate-50 rounded-full font-bold text-lg transition-all shadow-xl shadow-indigo-900/20 hover:scale-105">
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl leading-none">N</span>
                </div>
                <span className="text-xl font-bold text-white tracking-tight">NexusBank</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                NexusBank is a financial technology company, not a bank. Banking services provided by Nexus Partner Bank, Member FDIC.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Checking</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Savings</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Virtual Cards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Personal Loans</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Licenses</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <p>© {new Date().getFullYear()} NexusBank Technologies Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
