import { Shield, Target, Eye, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">من نحن</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            BladeSec هي شركة رائدة في مجال الأمن السيبراني، نقدم خدمات SOC مدارة احترافية
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">رؤيتنا</h2>
                <p className="text-slate-400 leading-relaxed mb-6">
                  أن نصبح الشريك الموثوق الأول للشركات في المنطقة لحماية أصولها الرقمية
                  وبياناتها الحساسة من التهديدات السيبرانية المتقدمة.
                </p>
                <h2 className="text-3xl font-bold mb-6">رسالتنا</h2>
                <p className="text-slate-400 leading-relaxed">
                  توفير خدمات أمنية سيبرانية عالية الجودة تساعد الشركات على بناء دفاعات متينة
                  ضد التهديدات، مع التركيز على الاستباقية والكشف المبكر.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-64 rounded-full flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(124, 58, 237, 0.2))' }}>
                  <Shield size={120} className="text-blade-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">قيمنا</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              المبادئ التي توجه عملنا وتعاملنا مع عملائنا
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: 'الأمان',
                description: 'نضمن أعلى معايير الأمان والسرية لبيانات عملائنا',
              },
              {
                icon: Target,
                title: 'التميز',
                description: 'نسعى دائماً لتقديم أفضل الخدمات والنتائج',
              },
              {
                icon: Eye,
                title: 'الشفافية',
                description: 'نكون صريحين وشفافين في جميع تعاملاتنا',
              },
              {
                icon: Award,
                title: 'الاحترافية',
                description: 'فريق من الخبراء المعتمدين في الأمن السيبراني',
              },
            ].map((value, index) => (
              <div key={index} className="glass-card p-6 text-center">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                     style={{ background: 'rgba(0, 212, 255, 0.1)' }}>
                  <value.icon size={28} className="text-blade-accent" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-slate-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">فريقنا</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              فريق من الخبراء المعتمدين في الأمن السيبراني
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'يونس الدحان',
                role: 'مؤسس ورئيس الأمن السيبراني',
                description: 'خبرة 7+ سنوات في SOC والأمن الدفاعي',
              },
              {
                name: 'أحمد العلي',
                role: 'مدير العمليات',
                description: 'خبرة في إدارة فرق SOC والاستجابة للحوادث',
              },
              {
                name: 'سارة الحربي',
                role: 'خبيرة Threat Intelligence',
                description: 'متخصصة في استخبارات التهديدات',
              },
            ].map((member, index) => (
              <div key={index} className="glass-card p-6 text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(124, 58, 237, 0.2))' }}>
                  <Shield size={48} className="text-blade-accent" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-blade-accent text-sm mb-2">{member.role}</p>
                <p className="text-slate-400 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
