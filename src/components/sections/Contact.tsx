import { useState, type FormEvent } from 'react'
import { Phone, MapPin, Mail, Send, AlertCircle } from 'lucide-react'
import { api } from '../../lib/api'
import { ContactAnimation } from '../../components/shared/ContactAnimation'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [company, setCompany] = useState('')
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormState('loading')
    setErrorMsg('')

    try {
      await api.sendContactMessage({ ...formData, company })
      setFormState('success')
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setFormState('error')
    }
  }

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '', message: '' })
    setCompany('')
    setFormState('idle')
    setErrorMsg('')
  }

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="font-mono text-sm text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
            {'//'} get_in_touch
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Let&apos;s build something
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <a href="tel:+237695469798" className="text-foreground hover:text-primary transition-colors">+237 695 469 798</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="text-foreground">Yaound&eacute;, Cameroon</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a href="mailto:gounounoubissiemarcdaniel@gmail.com" className="text-foreground hover:text-primary transition-colors">gounounoubissiemarcdaniel@gmail.com</a>
              </div>
            </div>

            <ContactAnimation />
          </div>

          <div>
            {formState === 'success' ? (
              <div className="p-8 rounded-xl border border-border bg-card text-center">
                <p className="text-lg text-primary font-medium">Message sent!</p>
                <p className="text-sm text-muted-foreground mt-2">I&apos;ll get back to you soon.</p>
                <button
                  onClick={handleReset}
                  className="mt-4 text-sm text-muted-foreground hover:text-primary underline underline-offset-4 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={company}
                    onChange={e => setCompany(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Name"
                      value={formData.name}
                      onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      maxLength={100}
                      className="w-full px-4 py-3 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Email *"
                      value={formData.email}
                      onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <textarea
                  required
                  placeholder="Message *"
                  rows={5}
                  maxLength={5000}
                  value={formData.message}
                  onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
                {formState === 'error' && (
                  <div className="flex items-center gap-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="w-full py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {formState === 'loading' ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Get in Touch
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
