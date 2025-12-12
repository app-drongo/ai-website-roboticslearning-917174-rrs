'use client';

import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_FAQ = {
  sectionTitle: 'Frequently Asked Questions',
  sectionSubtitle: 'Get answers to common questions about our robotics learning platform',
  faqs: [
    {
      question: 'What age groups is this robotics program suitable for?',
      answer:
        'Our robotics learning platform is designed for learners aged 8 and above. We offer different difficulty levels and programming languages to accommodate beginners through advanced students, including visual block programming for younger learners and text-based coding for more experienced students.',
    },
    {
      question: 'Do I need any prior programming experience to get started?',
      answer:
        'No prior programming experience is required! Our platform starts with visual drag-and-drop programming that makes it easy for complete beginners to understand robotics concepts. As you progress, you can transition to more advanced programming languages like Python and C++.',
    },
    {
      question: 'What hardware do I need for the robotics courses?',
      answer:
        'We provide comprehensive hardware kits with each course enrollment, including microcontrollers, sensors, motors, and building components. All you need is a computer or tablet with internet access. We also offer virtual simulation environments for those who prefer to start with software-only learning.',
    },
    {
      question: 'How long does it take to complete a robotics course?',
      answer:
        'Course duration varies by level and complexity. Beginner courses typically take 4-6 weeks with 2-3 hours of study per week, while advanced courses may take 8-12 weeks. Our self-paced learning approach allows you to progress at your own speed with lifetime access to course materials.',
    },
    {
      question: 'Is there support available if I get stuck on a project?',
      answer:
        'Absolutely! We provide multiple support channels including live chat with instructors, community forums, video tutorials, and weekly virtual office hours. Our expert mentors are robotics engineers and educators who are passionate about helping students succeed.',
    },
    {
      question: 'Can I use the skills learned for real-world applications?',
      answer:
        'Yes! Our curriculum is designed around practical, real-world robotics applications. Students work on projects like autonomous vehicles, home automation systems, and industrial robots. Many of our graduates have gone on to careers in robotics engineering, AI development, and STEM education.',
    },
  ],
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <section id="faq" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {config.faqs.map((faq, index) => {
            const isOpen = openItems.has(index);

            return (
              <Card
                key={index}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-200"
              >
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg sm:text-xl font-semibold pr-4">
                        <span data-editable={`faqs[${index}].question`}>{faq.question}</span>
                      </h3>
                      <div className="flex-shrink-0 text-muted-foreground">
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </div>
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${index}`}
                      className="px-6 pb-6 pt-0"
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                    >
                      <div className="text-muted-foreground leading-relaxed">
                        <span data-editable={`faqs[${index}].answer`}>{faq.answer}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 lg:mt-16">
          <div className="bg-muted text-muted-foreground rounded-lg p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-foreground">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-4">
              Our team is here to help you get started with robotics learning.
            </p>
            <div className="text-sm text-muted-foreground">
              Contact us at{' '}
              <a
                href="mailto:support@roboticslearning.com"
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                support@roboticslearning.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
