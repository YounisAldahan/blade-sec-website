import { Shield, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass-card border-0 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-blade-accent" />
              <span className="text-xl font-bold gradient-text">BladeSec</span>
            </div>
            <p className="text-slate-400 text-sm">
              شريكك الموثوق في الأمن السيبراني. نحمي مؤسستك من التهديدات السيبرانية المتقدمة.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="/services" className="hover:text-blade-accent transition-colors">الخدمات</a></li>
              <li><a href="/about" className="hover:text-blade-accent transition-colors">من نحن</a></li>
              <li><a href="/contact" className="hover:text-blade-accent transition-colors">تواصل معنا</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">الخدمات</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>SOC Monitoring</li>
              <li>Incident Response</li>
              <li>Threat Hunting</li>
              <li>Vulnerability Management</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-blade-accent" />
                <span>info@bladesec.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-blade-accent" />
                <span>+966 XX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-blade-accent" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} BladeSec. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
