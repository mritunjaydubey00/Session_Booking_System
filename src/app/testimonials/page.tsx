import Link from "next/link";
import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Testimonials", description: "Verified client feedback and testimonials." };

export default function TestimonialsPage() {
  return (
    <section className="section bg-burgundy text-white">
      <div className="container">
        <PageHero eyebrow="Testimonials" title="Client feedback" intro="Genuine feedback from clients who have experienced structured, confidential problem-solving coaching." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <article className="bg-cream/10 border-l-4 border-burgundy p-6 hover:border-burgundy transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5 text-burgundy"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L5 12.14 2 9.27l-3.9 2.74L12 2z" />
                </svg>
              </div>
              <div>
                <p className="font-serif text-lg leading-relaxed">
                  That was very unexpected of today... though I am glad it happened. I usually don't open up that much but today I did and I am glad i chose to do that. You listened very patiently and got my problems accurately. For that I am grateful towards you. It was a good session..because of you I organized the things which were a mess in my head. We were able to classify them into different categories. And now they would be easy to solve.
                  <br />
                  <br />
                  To conclude...it was a very great session which brought clarity and made me felt lighter afterwards
                  <span className="text-cream/60 ml-2">4/5 ✨🫂</span>
                </p>
                <p className="mt-3 text-cream/60 text-sm">— Client, via coaching session</p>
              </div>
            </div>
          </article>

          {/* Testimonial 2 */}
          <article className="bg-cream/10 border-l-4 border-burgundy p-6 hover:border-burgundy transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5 text-burgundy"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L5 12.14 2 9.27l-3.9 2.74L12 2z" />
                </svg>
              </div>
              <div>
                <p className="font-serif text-lg leading-relaxed">
                  Today was quite good. We worked on the thing and found out a very good solution. It's very comfortable with you , you provide a kind of environment where a person can freely express what they are feeling. I loved every moment of it. The feeling of love is still filling my heart and it's overflowing now. You asked questions today (a little more than the last time) which I liked so much about today's session. It was great and I hope to do more of them in the further future with you.
                  <br />
                  <br />
                  4.5/5 ✨🌼
                </p>
                <p className="mt-3 text-cream/60 text-sm">— Client, via coaching session</p>
              </div>
            </div>
          </article>

          {/* Testimonial 3 */}
          <article className="bg-cream/10 border-l-4 border-burgundy p-6 hover:border-burgundy transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5 text-burgundy"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L5 12.14 2 9.27l-3.9 2.74L12 2z" />
                </svg>
              </div>
              <div>
                <p className="font-serif text-lg leading-relaxed">
                  It was quite good actually I didn't really expect it but because of it I really started loving myself more and it helped with my daily tasks and routine. Now I feel healthier and disciplined and have a clarity of a lot of things so yeah a big thank you for that
                  <br />
                  <br />
                  4.6/5 ✨
                </p>
                <p className="mt-3 text-cream/60 text-sm">— Client, via coaching session</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}