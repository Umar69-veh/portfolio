import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, Sparkles, Check, Clock, ArrowRight, Zap, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'

const projectTypes = [
  { id: 'landing', label: 'Landing Page / Portfolio', baseDays: 5, basePrice: 250, desc: 'High-converting responsive site' },
  { id: 'web-app', label: 'Full-Stack Web App', baseDays: 14, basePrice: 650, desc: 'MERN or Next.js custom application' },
  { id: 'ecommerce', label: 'E-Commerce / Store Portal', baseDays: 12, basePrice: 550, desc: 'Product catalog & checkout system' },
  { id: 'portal', label: 'Admin / Management Portal', baseDays: 10, basePrice: 480, desc: 'Dashboard with analytics & user management' },
]

const addOnFeatures = [
  { id: 'auth', label: 'User Auth & Role Management', days: 2, price: 100 },
  { id: 'payments', label: 'Payment Gateway (Stripe/PayPal)', days: 2, price: 120 },
  { id: 'admin', label: 'Admin Dashboard & Analytics', days: 3, price: 150 },
  { id: 'api', label: 'Custom REST API Integration', days: 2, price: 100 },
  { id: 'ai', label: 'AI / Gemini Logic Integration', days: 3, price: 180 },
  { id: 'animations', label: 'Premium 3D & Micro-Animations', days: 2, price: 90 },
]

export default function ProjectEstimator() {
  const [selectedType, setSelectedType] = useState(projectTypes[1])
  const [selectedAddons, setSelectedAddons] = useState(['auth', 'admin', 'api'])
  const [expressDelivery, setExpressDelivery] = useState(false)

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // Calculations
  const addonsTotalDays = selectedAddons.reduce((sum, id) => {
    const feat = addOnFeatures.find((f) => f.id === id)
    return sum + (feat ? feat.days : 0)
  }, 0)

  const addonsTotalPrice = selectedAddons.reduce((sum, id) => {
    const feat = addOnFeatures.find((f) => f.id === id)
    return sum + (feat ? feat.price : 0)
  }, 0)

  let totalDays = selectedType.baseDays + addonsTotalDays
  let totalPrice = selectedType.basePrice + addonsTotalPrice

  if (expressDelivery) {
    totalDays = Math.max(3, Math.round(totalDays * 0.65))
    totalPrice = Math.round(totalPrice * 1.25)
  }

  const handleBookProject = () => {
    const featureNames = selectedAddons
      .map((id) => addOnFeatures.find((f) => f.id === id)?.label)
      .filter(Boolean)
      .join(', ')

    const autoMsg = `Hi Umar, I am interested in building a ${selectedType.label}.\nFeatures: ${featureNames || 'Standard Features'}.\nDelivery: ${expressDelivery ? 'Express (Priority)' : 'Standard'}.\nEstimated Scope: ~$${totalPrice} (${totalDays} Days).`

    const messageInput = document.querySelector('textarea[name="message"]')
    if (messageInput) {
      messageInput.value = autoMsg
      // Dispatch input event to trigger react state update if needed
      messageInput.dispatchEvent(new Event('input', { bubbles: true }))
    }

    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="estimator" className="relative py-28 container-pad bg-white/[0.01]">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gradient opacity-10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <Reveal>
          <p className="section-eyebrow justify-center">
            <Calculator size={14} className="text-primary" /> Interactive Estimator
          </p>
          <h2 className="section-heading">
            Estimate your <span className="gradient-text">project cost & timeline</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Select your project type and desired features to calculate an instant estimated timeline and budget for your custom build.
          </p>
        </Reveal>
      </div>

      <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 mt-14 max-w-5xl mx-auto relative z-10">
        {/* Left Options Column */}
        <Reveal>
          <div className="card p-7 space-y-7">
            {/* Step 1: Select Project Type */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3">
                1. Select Project Type
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {projectTypes.map((type) => {
                  const isSelected = selectedType.id === type.id
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`text-left p-4 rounded-xl border transition-all duration-300 relative ${
                        isSelected
                          ? 'border-primary bg-primary/10 text-white shadow-glow'
                          : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-sm">{type.label}</p>
                        {isSelected && <Check size={16} className="text-primary" />}
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5">{type.desc}</p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Select Key Features */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3">
                2. Choose Add-on Features
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {addOnFeatures.map((feature) => {
                  const isChecked = selectedAddons.includes(feature.id)
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      onClick={() => toggleAddon(feature.id)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border text-xs font-medium transition-all duration-300 ${
                        isChecked
                          ? 'border-accent bg-accent/10 text-white'
                          : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <span>{feature.label}</span>
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                          isChecked ? 'border-accent bg-accent text-white' : 'border-white/20 bg-white/5'
                        }`}
                      >
                        {isChecked && <Check size={12} />}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 3: Delivery Speed */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white flex items-center gap-2">
                  <Zap size={16} className="text-amber-400" /> Express Delivery Option
                </p>
                <p className="text-xs text-slate-400 mt-0.5">35% faster turnaround time for urgent deadlines.</p>
              </div>
              <button
                type="button"
                onClick={() => setExpressDelivery(!expressDelivery)}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${
                  expressDelivery ? 'bg-amber-500' : 'bg-white/10'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                    expressDelivery ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Right Summary Card */}
        <Reveal delay={0.15}>
          <div className="card p-7 flex flex-col justify-between h-full bg-gradient-to-b from-white/[0.04] to-white/[0.01] border-primary/20 relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary">
                <Sparkles size={14} /> Estimated Summary
              </div>

              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wide">Estimated Budget</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-4xl font-display font-bold text-white">${totalPrice}</span>
                  <span className="text-xs text-slate-400">USD</span>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wide">Estimated Timeline</p>
                <div className="flex items-center gap-2 mt-1.5 text-white font-medium">
                  <Clock size={16} className="text-accent" />
                  <span>{totalDays} Business Days</span>
                  {expressDelivery && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Express
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-300">
                <p className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400" /> 100% Satisfaction Guarantee
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400" /> Full Source Code & Deployment
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400" /> 30-Day Post-Launch Support
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBookProject}
              className="mt-8 btn-primary w-full py-3.5 inline-flex items-center justify-center gap-2 text-sm font-semibold shadow-glow"
            >
              Book This Project <ArrowRight size={16} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
