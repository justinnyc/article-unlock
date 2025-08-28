import { Card } from '@/components/ui/card';
import { Search, Archive, ExternalLink } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: 'Find Your Article',
      description: 'Paste the URL of any article you want to read into our search box.',
    },
    {
      icon: Archive,
      title: 'We Archive It',
      description: 'Our system checks for existing archives or creates a new one using archive.is.',
    },
    {
      icon: ExternalLink,
      title: 'Read Freely',
      description: 'Access the archived version without paywalls or subscription requirements.',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600">
            Get access to any article in three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="p-8 text-center border-0 shadow-md bg-white hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon className="h-10 w-10 text-blue-600" />
                </div>
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            We use archive.is, a legitimate web archiving service, to preserve snapshots of web pages. 
            This service is legal and helps preserve internet content for research and historical purposes.
          </p>
        </div>
      </div>
    </section>
  );
}