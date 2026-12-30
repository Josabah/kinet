import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { brand, pageSeo } from '@/config/seo';
import { buildInnerPageJsonLd } from '@/lib/seoJsonLd';

const Terms = () => (
  <div className="flex min-h-screen flex-col bg-background text-foreground">
    <SeoHead
      title={pageSeo.terms.title}
      description={pageSeo.terms.description}
      path={pageSeo.terms.path}
      jsonLd={buildInnerPageJsonLd({
        title: pageSeo.terms.title,
        description: pageSeo.terms.description,
        path: pageSeo.terms.path,
        breadcrumbs: [
          { name: brand.name, path: '/' },
          { name: 'Terms', path: pageSeo.terms.path },
        ],
      })}
    />
    <Header />
    <main id="main-content" className="flex-1 pt-28 md:pt-32 pb-20 md:pb-24" tabIndex={-1}>
      <div className="container mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground mb-3">
            Legal
          </p>
          <h1 className="font-display text-h3 sm:text-h2 font-bold text-heading mb-6">
            Terms of use
          </h1>
          <div className="space-y-4 text-body text-muted-foreground leading-relaxed">
            <p>
              By using this website you agree not to misuse it or attempt to disrupt its operation.
              Content on this site is provided for general information about Kinet Solutions and may
              change without notice.
            </p>
            <p>
              Project engagements are governed by separate statements of work or agreements between
              you and Kinet Solutions. Nothing on this page replaces those contracts.
            </p>
            <p>
              For questions about these terms, contact{' '}
              <a
                className="text-heading underline decoration-heading/30 underline-offset-[0.22em] hover:decoration-heading"
                href="mailto:contact@kinetsolutions.dev"
              >
                contact@kinetsolutions.dev
              </a>
              .
            </p>
          </div>
          <p className="mt-8 text-sm text-muted-foreground tabular-nums">
            Last updated: April 5, 2026
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-heading/[0.08] pt-6 text-sm">
            <Link to="/" className="font-medium text-heading underline decoration-heading/25 underline-offset-[0.24em] hover:decoration-heading">
              Back to home
            </Link>
            <Link to="/privacy" className="text-muted-foreground hover:text-heading transition-colors">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Terms;
