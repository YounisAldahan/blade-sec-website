import { Link } from 'react-router-dom';
import { Shield, CheckCircle, ArrowRight } from 'lucide-react';
import { services } from '../data/services';

export default function Services() {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">خدماتنا</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            نقدم مجموعة شاملة من خدمات الأمن السيبراني لحماية مؤسستك من جميع التهديدات
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="glass-card p-8 hover:border-blade-accent/50 transition-all group">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                     style={{ background: 'rgba(0, 212, 255, 0.1)' }}>
                  <Shield size={28} className="text-blade-accent" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 mb-6">{service.description}</p>

                <div className="space-y-3 mb-6">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 text-slate-300 text-sm">
                      <CheckCircle size={16} className="text-blade-accent flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="text-blade-accent font-semibold mb-4">{service.price}</div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white transition-all"
                    style={{ background: 'linear-gradient(90deg, #00d4ff, #7c3aed)' }}
                  >
                    اطلب الخدمة
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-12 text-center"
               style={{ background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1))' }}>
            <h2 className="text-3xl font-bold mb-4">هل تحتاج خدمة مخصصة؟</h2>
            <p className="text-slate-400 mb-8">
              تواصل معنا لمناقشة احتياجاتك الخاصة وسنصميم حلاً يناسبك
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all hover:scale-105"
              style={{ background: 'linear-gradient(90deg, #00d4ff, #7c3aed)' }}
            >
              تواصل معنا
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
