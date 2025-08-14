'use client';

import CollapsibleTabs from '../ui/CollapsibleTabs';

const faqItems = [
  {
    id: 'what-services',
    title: 'What services does Dactina offer?',
    content: (
      <div>
        <p className="mb-4">
          We offer a comprehensive range of digital services including:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li>Web Development (React, Next.js, Full-stack solutions)</li>
          <li>Mobile Development (React Native, Native iOS/Android)</li>
          <li>Cloud Solutions (AWS, Azure, GCP, DevOps)</li>
          <li>UI/UX Design (User research, Prototyping, Design systems)</li>
          <li>Digital Marketing (SEO, Social media, Analytics)</li>
          <li>Technology Consulting (Architecture, Strategy, Training)</li>
        </ul>
      </div>
    )
  },
  {
    id: 'project-timeline',
    title: 'How long does a typical project take?',
    content: (
      <div>
        <p className="mb-4">
          Project timelines vary depending on complexity and scope:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li><strong>Simple websites:</strong> 2-4 weeks</li>
          <li><strong>Complex web applications:</strong> 2-6 months</li>
          <li><strong>Mobile apps:</strong> 3-8 months</li>
          <li><strong>Enterprise solutions:</strong> 6-12 months</li>
        </ul>
        <p className="mt-4">
          We provide detailed project timelines during our initial consultation and keep you updated throughout the development process.
        </p>
      </div>
    )
  },
  {
    id: 'cost-pricing',
    title: 'How much do your services cost?',
    content: (
      <div>
        <p className="mb-4">
          Our pricing is project-based and depends on several factors:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li>Project complexity and scope</li>
          <li>Timeline requirements</li>
          <li>Technology stack needed</li>
          <li>Ongoing support and maintenance</li>
        </ul>
        <p className="mt-4">
          We offer free consultations to discuss your project and provide a detailed quote. 
          Our pricing is transparent with no hidden fees, and we work within your budget to 
          deliver maximum value.
        </p>
      </div>
    )
  },
  {
    id: 'support-maintenance',
    title: 'Do you provide ongoing support and maintenance?',
    content: (
      <div>
        <p className="mb-4">
          Yes! We offer comprehensive support and maintenance services:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li>24/7 monitoring and support</li>
          <li>Regular security updates</li>
          <li>Performance optimization</li>
          <li>Feature enhancements</li>
          <li>Technical support and troubleshooting</li>
          <li>Backup and disaster recovery</li>
        </ul>
        <p className="mt-4">
          We offer flexible maintenance packages to suit your needs and budget, 
          ensuring your digital solutions continue to perform optimally.
        </p>
      </div>
    )
  },
  {
    id: 'technology-stack',
    title: 'What technologies do you work with?',
    content: (
      <div>
        <p className="mb-4">
          We work with modern, industry-standard technologies:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Frontend:</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>React, Next.js, Vue.js</li>
              <li>TypeScript, JavaScript</li>
              <li>Tailwind CSS, Styled Components</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Backend:</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>Node.js, Python, Java</li>
              <li>Express, FastAPI, Spring</li>
              <li>PostgreSQL, MongoDB, Redis</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Mobile:</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>React Native</li>
              <li>Swift (iOS), Kotlin (Android)</li>
              <li>Flutter</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Cloud & DevOps:</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>AWS, Azure, Google Cloud</li>
              <li>Docker, Kubernetes</li>
              <li>CI/CD pipelines</li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'getting-started',
    title: 'How do I get started with Dactina?',
    content: (
      <div>
        <p className="mb-4">
          Getting started is easy! Here&apos;s our simple process:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-gray-600">
          <li><strong>Initial Consultation:</strong> Contact us for a free consultation to discuss your project needs and goals</li>
          <li><strong>Project Proposal:</strong> We&apos;ll provide a detailed proposal with timeline, scope, and pricing</li>
          <li><strong>Contract & Planning:</strong> Once approved, we&apos;ll finalize the contract and create a detailed project plan</li>
          <li><strong>Development:</strong> Our team begins development with regular updates and milestone reviews</li>
          <li><strong>Testing & Launch:</strong> Thorough testing followed by deployment and launch support</li>
          <li><strong>Ongoing Support:</strong> Continued maintenance and support as needed</li>
        </ol>
        <p className="mt-4">
          Ready to start? Contact us today using the form below or give us a call!
        </p>
      </div>
    )
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Find answers to common questions about our services, process, and how we can help your business grow.
          </p>
        </div>

        <div className="mb-12">
          <CollapsibleTabs 
            items={faqItems} 
            allowMultiple={false}
            className="space-y-4"
          />
        </div>

        <div className="text-center bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Still Have Questions?</h3>
          <p className="text-gray-600 mb-6">
            Can&apos;t find the answer you&apos;re looking for? Our team is here to help.
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
