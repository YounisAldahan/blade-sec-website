import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Integrate with email service
    console.log('Form submitted:', formData);
    alert('شكراً لتواصلك معنا! سنتواصل معك قريباً.');
    setFormData({ name: '', email: '', company: '', service: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">تواصل معنا</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            نحن هنا لمساعدتك. تواصل معنا اليوم للحصول على استشارة مجانية
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">معلومات الاتصال</h2>
                <p className="text-slate-400 mb-8">
                  تواصل معنا عبر أي من الطرق التالية أو املأ النموذج وسيقوم فريقنا بالرد عليك
                </p>
              </div>

              <div className="space-y-6">
                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                       style={{ background: 'rgba(0, 212, 255, 0.1)' }}>
                    <Mail size={24} className="text-blade-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">البريد الإلكتروني</h3>
                    <p className="text-slate-400">info@bladesec.com</p>
                  </div>
                </div>

                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                       style={{ background: 'rgba(0, 212, 255, 0.1)' }}>
                    <Phone size={24} className="text-blade-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">الهاتف</h3>
                    <p className="text-slate-400">+966 XX XXX XXXX</p>
                  </div>
                </div>

                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                       style={{ background: 'rgba(0, 212, 255, 0.1)' }}>
                    <MapPin size={24} className="text-blade-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">العنوان</h3>
                    <p className="text-slate-400">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold mb-6">اطلب خدمة</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blade-accent focus:outline-none transition-colors"
                    placeholder="أدخل اسمك"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blade-accent focus:outline-none transition-colors"
                    placeholder="أدخل بريدك الإلكتروني"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    اسم الشركة
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blade-accent focus:outline-none transition-colors"
                    placeholder="أدخل اسم شركتك"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    الخدمة المطلوبة
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blade-accent focus:outline-none transition-colors"
                  >
                    <option value="">اختر الخدمة</option>
                    <option value="soc">SOC Monitoring 24/7</option>
                    <option value="incident">Incident Response</option>
                    <option value="threat">Threat Hunting</option>
                    <option value="vulnerability">Vulnerability Management</option>
                    <option value="log">Log Management</option>
                    <option value="intelligence">Threat Intelligence</option>
                    <option value="assessment">Security Assessment</option>
                    <option value="compliance">Compliance</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    الرسالة *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blade-accent focus:outline-none transition-colors resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-105"
                  style={{ background: 'linear-gradient(90deg, #00d4ff, #7c3aed)' }}
                >
                  <Send size={20} />
                  إرسال الطلب
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
