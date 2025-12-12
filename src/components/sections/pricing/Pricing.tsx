'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Zap, Users, Building } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  sectionTitle: 'Choose Your Learning Path',
  sectionSubtitle: 'Flexible plans designed for students, educators, and professionals',
  billingToggle: true,
  guarantee: '30-day money-back guarantee on all plans',
  plans: [
    {
      id: 'student',
      name: 'Student',
      icon: 'Zap',
      description: 'Perfect for individual learners starting their robotics journey',
      monthlyPrice: 29,
      yearlyPrice: 290,
      popular: false,
      features: [
        'Access to 50+ interactive lessons',
        'Basic robot simulation environment',
        'Community forum support',
        'Mobile app access',
        'Progress tracking',
      ],
      ctaText: 'Start Learning',
      ctaHref: '/signup/student',
    },
    {
      id: 'educator',
      name: 'Educator',
      icon: 'Users',
      description: 'Comprehensive tools for teachers and educational institutions',
      monthlyPrice: 79,
      yearlyPrice: 790,
      popular: true,
      features: [
        'Everything in Student plan',
        'Classroom management tools',
        'Advanced simulation environments',
        'Assignment creation & grading',
        'Student progress analytics',
        'Priority email support',
      ],
      ctaText: 'Start Teaching',
      ctaHref: '/signup/educator',
    },
    {
      id: 'professional',
      name: 'Professional',
      icon: 'Building',
      description: 'Advanced features for professionals and enterprise teams',
      monthlyPrice: 149,
      yearlyPrice: 1490,
      popular: false,
      features: [
        'Everything in Educator plan',
        'Custom robot configurations',
        'API access for integrations',
        'White-label solutions',
        'Dedicated account manager',
        '24/7 phone support',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact/sales',
    },
  ],
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isYearly, setIsYearly] = useState(true);

  const getIcon = (iconName: string) => {
    const icons = {
      Zap: Zap,
      Users: Users,
      Building: Building,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-6 w-6" />;
  };

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center mb-12">
          <div className="bg-muted rounded-lg p-1 flex items-center">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                !isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Yearly
              <Badge variant="secondary" className="ml-2 text-xs">
                Save 17%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {config.plans.map((plan, idx) => (
            <Card
              key={plan.id}
              className={`relative ${
                plan.popular
                  ? 'border-primary shadow-lg scale-105'
                  : 'border-border hover:border-primary/50'
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">{getIcon(plan.icon)}</div>
                </div>
                <h3 className="text-xl font-bold">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>
                <p className="text-muted-foreground text-sm">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>
                <div className="mt-4">
                  <div className="text-4xl font-bold">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    per {isYearly ? 'year' : 'month'}
                  </div>
                  {isYearly && (
                    <div className="text-xs text-muted-foreground">
                      ${Math.round(plan.yearlyPrice / 12)}/month billed annually
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">
                        <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Guarantee */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            <span data-editable="guarantee">{config.guarantee}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
