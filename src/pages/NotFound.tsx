import { Link, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { pageSeo } from '@/config/seo';

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title={pageSeo.notFound.title}
        description={pageSeo.notFound.description}
        path={location.pathname}
        noindex
      />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 items-center justify-center px-6 pt-28 pb-24"
      >
        <div className="mx-auto max-w-md text-center">
          <p className="font-mono text-sm font-medium text-muted-foreground tabular-nums mb-3">
            404
          </p>
          <h1 className="font-display text-h3 sm:text-h2 font-bold text-heading">
            Page not found
          </h1>
          <p className="mt-4 text-body text-muted-foreground leading-relaxed">
            The page you requested moved or does not exist.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/" className="btn-primary px-7">
              Back to home
            </Link>
            <Link to="/projects" className="btn-quiet px-5">
              View projects
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
