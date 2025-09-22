'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
} from 'lucide-react';

export default function Footer() {
  const router = useRouter();

  const footerSections = [
    {
      title: 'Solutions',
      links: [
        { name: 'AI Development', href: '#ai-development' },
        { name: 'Cloud Migration', href: '#cloud-migration' },
        { name: 'Digital Transformation', href: '/digital-transformation' },
        { name: 'Custom Software', href: '/custom-software' },
        { name: 'API Integration', href: '/api-integration' },
        { name: 'Technical Consulting', href: '/consulting' },
      ],
    },
    {
      title: 'Industries',
      links: [
        { name: 'Healthcare Tech', href: '#healthcare' },
        { name: 'FinTech Solutions', href: '/fintech' },
        { name: 'Enterprise Software', href: '/enterprise' },
        { name: 'E-commerce Platforms', href: '/ecommerce' },
        { name: 'IoT Development', href: '/iot' },
        { name: 'Blockchain Services', href: '#blockchain' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Tech Insights', href: '/tech-insights' },
        { name: 'Developer Community', href: '/developer-community' },
        { name: 'Implementation Guides', href: '/implementation-guides' },
        { name: 'Technical Webinars', href: '/technical-webinars' },
        { name: 'Innovation Lab', href: '/innovation-lab' },
        { name: 'System Status', href: '/system-status' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Data Privacy Policy', href: '/data-privacy' },
        { name: 'Service Agreement', href: '/service-agreement' },
        { name: 'Cookie Management', href: '/cookie-management' },
        { name: 'GDPR Compliance', href: '/gdpr-compliance' },
        { name: 'Security Framework', href: '/security-framework' },
        { name: 'Audit & Compliance', href: '/audit-compliance' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/innovatetech' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/innovatetech' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/innovatetech' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/innovatetech' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/innovatetech' },
  ];

  // ACTION_PLACEHOLDER_START
  const handleNewsletterSignup = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  return (
    <footer className="bg-background border-t border/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="#home" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">IT</span>
                </div>
                <span className="font-bold text-xl">InnovateTech</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Pioneering the future of technology with cutting-edge AI solutions, cloud
                infrastructure, and digital innovation. Trusted by Fortune 500 companies and
                emerging startups worldwide.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">solutions@innovatetech.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">+1 (888) INNOVATE</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Silicon Valley Innovation Hub, CA</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Tech Innovation Updates</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your professional email"
                  className="flex-1 px-3 py-2 text-sm border border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3" onClick={handleNewsletterSignup}>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Receive cutting-edge tech insights and innovation updates. Enterprise-grade privacy
                guaranteed.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border/50 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 InnovateTech. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Engineered with <Heart className="size-3 text-red-500 fill-current" /> by our
                innovation team
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Connect with us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border/30">
            <Link
              href="/technical-sitemap"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Technical Sitemap
            </Link>
            <Link
              href="/accessibility-standards"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Accessibility Standards
            </Link>
            <Link
              href="/cookie-preferences"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Cookie Preferences
            </Link>
            <Link
              href="/technical-support"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Technical Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
