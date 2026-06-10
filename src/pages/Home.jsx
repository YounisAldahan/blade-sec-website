import { Link } from 'react-router-dom';
import { ArrowRight, Shield, CheckCircle, Users, TrendingUp } from 'lucide-react';
import { services } from '../data/services';

export default function Home() {
  const featuredServices = services.slice(0, 4);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-blade-darker via-blade-dark to-blade-darker" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 bg-blade-accent rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-blade-accent2 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
               style={{ background: 'rgba(0, 212, 255, 0.1)', border: '1px solid rgba(0, 212, 255, 0.3)' }}>
            <Shield size={16} className="text-blade-accent" />
            <span className="text-blade-accent">MSSP موثوق</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">BladeSec</span> - حماية سيبرانية متقدمة
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-8">
            نقدم خدمات SOC مدارة احترافية لحماية مؤسستك من التهديدات السيبرانية المتقدمة.
            فريقنا من الخبراء يعمل على مدار الساعة لضمان أمن بياناتك.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="px-8 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105"
              style={{ background: 'linear-gradient(90deg, #00d4ff, #7c3aed)' }}
            >
              استكشف خدماتنا
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 rounded-xl font-semibold text-white glass-card hover:border-blade-accent/50 transition-all flex items-center justify-center gap-2"
            >
              تواصل معنا
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'عملاء محميين', value: '50+' },
              { label: 'حوادث معالجة', value: '200+' },
              { label: 'سنوات خبرة', value: '7+' },
              { label: 'فريق محترف', value: '24/7' },
            ].map((stat, index) => (
              <div key={index} className="glass-card p-6 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">خدماتنا</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              نقدم مجموعة شاملة من خدمات الأمن السيبراني لحماية مؤسستك من جميع التهديدات
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <div key={service.id} className="glass-card p-6 hover:border-blade-accent/50 transition-all group">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                     style={{ background: 'rgba(0, 212, 255, 0.1)' }}>
                  <Shield size={24} className="text-blade-accent" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{service.description}</p>
                <Link
                  to="/services"
                  className="text-blade-accent text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  اعرف المزيد
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white glass-card hover:border-blade-accent/50 transition-all"
            >
              عرض جميع الخدمات
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">لماذا BladeSec؟</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              نحن نقدم أكثر من مجرد خدمات أمنية - نحن نقدم راحة البال
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle,
                title: 'خبرة متخصصة',
                description: 'فريق من الخبراء المعتمدين في الأمن السيبراني مع سنوات من الخبرة في SOC',
              },
              {
                icon: Users,
                title: 'دعم 24/7',
                description: 'فريق يعمل على مدار الساعة لمراقبة والاستجابة للحوادث الأمنية',
              },
              {
                icon: TrendingUp,
                title: 'تقنيات متقدمة',
                description: 'نستخدم أحدث الأدوات والتقنيات للكشف عن التهديدات والاستجابة لها',
              },
            ].map((item, index) => (
              <div key={index} className="glass-card p-8 text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                     style={{ background: 'rgba(124, 58, 237, 0.1)' }}>
                  <item.icon size={32} className="text-blade-accent2" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-12 text-center"
               style={{ background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1))' }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              جاهز لحماية مؤسستك؟
            </h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              تواصل معنا اليوم للحصول على استشارة مجانية وتعرف كيف يمكننا مساعدتك في حماية بياناتك
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all hover:scale-105"
              style={{ background: 'linear-gradient(90deg, #00d4ff, #7c3aed)' }}
            >
              ابدأ الآن
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
