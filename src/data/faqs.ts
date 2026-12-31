export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'How fast do you ship?',
    answer:
      'Most MVPs and v1 products ship in 3 to 6 weeks, depending on scope. We use AI-native workflows to move fast without cutting corners on architecture or testing.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'We stand behind our work with 30 days of free post-launch maintenance. After that, you can keep us on for new features and iterations, or take full ownership of the codebase.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'Serious founders launching a new product, scaling an existing business into software, or rebuilding clunky apps that are holding them back.',
  },
  {
    question: 'How are you different from a traditional agency or freelancers?',
    answer:
      'Agencies bury you in layers, slow timelines, and junior handoffs. Freelancers disappear or ship fragile code. We are a small, handpicked team of designers and engineers who take full ownership from UI/UX to deployment.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'Every product is different. After a short call, we send a clear proposal with fixed milestones, timeline, and pricing. No hourly padding and no surprises.',
  },
  {
    question: 'Can you work with our existing codebase or team?',
    answer:
      'Yes. We regularly step in to rebuild fragile products, ship new mobile apps alongside an existing backend, or work directly with your in-house team.',
  },
  {
    question: 'Do you sign NDAs?',
    answer:
      'Yes. If your product requires one, we are happy to sign before you share the details.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Book a 15-minute discovery call or send us a short brief below. We reply within one business day.',
  },
];
