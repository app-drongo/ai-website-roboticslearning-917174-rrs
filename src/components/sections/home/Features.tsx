'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, Code, Zap, Users, Trophy, BookOpen } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need to Master Robotics',
  sectionSubtitle:
    'Comprehensive learning tools and resources designed for practical robotics education',
  features: [
    {
      icon: 'Bot',
      title: 'Interactive Robot Simulators',
      description:
        'Practice programming with virtual robots before building physical ones. Our advanced simulators provide realistic physics and sensor feedback.',
      badge: 'Core Feature',
    },
    {
      icon: 'Code',
      title: 'Visual Programming Interface',
      description:
        'Learn robotics programming through drag-and-drop blocks or traditional code. Perfect for beginners and advanced learners alike.',
      badge: 'Beginner Friendly',
    },
    {
      icon: 'Zap',
      title: 'Real-time Hardware Integration',
      description:
        'Connect and control actual robots, sensors, and actuators. Bridge the gap between theory and practical application.',
      badge: 'Hands-on',
    },
    {
      icon: 'Users',
      title: 'Collaborative Learning Environment',
      description:
        'Work on team projects, share code, and learn from peers. Built-in collaboration tools for group assignments and competitions.',
      badge: 'Team Work',
    },
    {
      icon: 'Trophy',
      title: 'Gamified Learning Paths',
      description:
        'Progress through structured challenges and earn achievements. Competitive leaderboards and skill-based progression tracking.',
      badge: 'Engaging',
    },
    {
      icon: 'BookOpen',
      title: 'Comprehensive Curriculum',
      description:
        'From basic mechanics to advanced AI integration. Structured lessons covering kinematics, control systems, and machine learning.',
      badge: 'Complete',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const iconMap = {
      Bot: Bot,
      Code: Code,
      Zap: Zap,
      Users: Users,
      Trophy: Trophy,
      BookOpen: BookOpen,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Bot;
    return <IconComponent className="h-8 w-8" />;
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-secondary text-secondary-foreground text-xs font-medium"
                  >
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-muted/50 text-muted-foreground rounded-lg p-8 max-w-2xl mx-auto">
            <p className="text-lg font-medium mb-2">Ready to start your robotics journey?</p>
            <p className="text-sm">
              Join thousands of students already mastering robotics through hands-on learning
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
