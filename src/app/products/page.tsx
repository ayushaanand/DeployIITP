import { Metadata } from 'next';

import { Section } from '@/components/ui/Section';
import { Heading, Text } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import productsData from '@/data/products.json';

export const metadata: Metadata = {
  title: 'Products & Technology - Prof. A. K. Thakur',
  description: 'Battery Management Systems, Inverters, and Electrode Materials.',
};

export default function ProductsPage() {
  return (
    <>
      <Section className="bg-surface pb-12 pt-24 border-b border-brand/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="label-eyebrow">TRL-9 COMMERCIAL READY</span>
          <Heading as="h1" className="mb-6 text-4xl lg:text-5xl">
            Products & Technology
          </Heading>
          <div className="gold-rule mx-auto mb-8 w-1/2 max-w-xs" />
          <Text className="mx-auto max-w-2xl text-lg">
            Translating cutting-edge lab research into commercial energy solutions.
          </Text>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {productsData.verticals.map((product, idx) => (
              <div key={idx} className={`flex flex-col gap-8 lg:items-center lg:gap-16 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                {/* Info Side */}
                <div className="flex-1">
                  <Badge variant="action" className="mb-4">{product.trl}</Badge>
                  <Heading as="h2" className="mb-4 text-3xl font-bold tracking-tight text-brand">
                    {product.name}
                  </Heading>
                  <div className="mb-6 h-1 w-12 rounded-full bg-action" />
                  <Text className="text-lg leading-relaxed text-brand/80">
                    {product.description}
                  </Text>

                  {product.certifications.length > 0 && (
                    <div className="mt-8">
                      <p className="mb-3 font-semibold text-brand/60 uppercase tracking-widest text-sm">Certifications</p>
                      <div className="flex flex-wrap gap-4">
                        {product.certifications.map((cert, cIdx) => (
                          <img key={cIdx} src={cert} alt="Certification" className="h-12 w-auto object-contain rounded-md bg-white shadow-sm p-1 border border-brand/5" />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Single Image Side */}
                <div className="flex-1 w-full max-w-xl">
                  {product.images.length > 0 && (
                    <div className="overflow-hidden rounded-2xl border border-brand/10 bg-surface/50 shadow-md aspect-video w-full">
                      <img 
                        src={product.images[0]} 
                        alt={product.name} 
                        className="size-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
