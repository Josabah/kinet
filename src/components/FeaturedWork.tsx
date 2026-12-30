import { marqueeProjects } from '@/data/projects';
import ProjectShowcaseCard from '@/components/projects/ProjectShowcaseCard';

const verifiedReach = [
  { value: '12,150+', label: 'Learners on Havan Academy' },
  { value: '8,535+', label: 'Exam accounts on UAT Model' },
  { value: '14,172+', label: 'Questions on FreshmanExam' },
  { value: '15.7K+', label: 'Organic Search clicks across builds' },
] as const;

const FeaturedWork = () => (
  <section
    aria-label="Featured client work"
    className="relative z-10 bg-background pt-2 pb-12 md:pt-4 md:pb-16"
  >
    <div
      className="overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
      }}
    >
      <div className="flex w-max work-marquee-track py-4">
        <div className="flex gap-4 pr-4 sm:gap-5 sm:pr-5 md:gap-6 md:pr-6">
          {marqueeProjects.map((project) => (
            <ProjectShowcaseCard key={project.slug} project={project} variant="marquee" />
          ))}
        </div>
        {/* Duplicate visual track hidden from assistive tech and keyboard focus */}
        <div
          aria-hidden="true"
          className="flex gap-4 pr-4 sm:gap-5 sm:pr-5 md:gap-6 md:pr-6"
        >
          {marqueeProjects.map((project) => (
            <ProjectShowcaseCard
              key={`${project.slug}-dup`}
              project={project}
              variant="marquee"
              decorative
            />
          ))}
        </div>
      </div>
    </div>

    {/* Verified production scale: every figure maps directly to shipped work */}
    <div className="container mx-auto mt-10 max-w-6xl px-6 md:mt-14">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-heading/[0.08] pt-8 md:grid-cols-4 md:gap-x-8">
        {verifiedReach.map((item) => (
          <div key={item.label} className="min-w-0">
            <dd className="font-display text-h4 sm:text-h3 font-bold tracking-[-0.025em] text-heading tabular-nums">
              {item.value}
            </dd>
            <dt className="mt-1 text-xs sm:text-sm text-muted-foreground leading-snug">
              {item.label}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default FeaturedWork;
