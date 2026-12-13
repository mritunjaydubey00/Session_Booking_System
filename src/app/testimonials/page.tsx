import Link from "next/link";
import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Testimonials", description: "Verified client feedback and testimonials." };

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Client feedback"
        intro="Genuine feedback from clients who have experienced structured, confidential problem-solving coaching."
      />
      <section className="section bg-warm-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <article className="card p-8 border-l-4 border-burgundy flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-burgundy">Session Feedback</span>
                  <span className="text-sm font-semibold px-2.5 py-1 bg-cream text-charcoal rounded">4/5 ✨🫂</span>
                </div>
                <p className="font-serif text-lg leading-relaxed text-charcoal/90">
                  &ldquo;That was very unexpected of today... though I am glad it happened. I usually don't open up that much but today I did and I am glad i chose to do that. You listened very patiently and got my problems accurately. For that I am grateful towards you. It was a good session..because of you I organized the things which were a mess in my head. We were able to classify them into different categories. And now they would be easy to solve.
                  <br />
                  <br />
                  To conclude...it was a very great session which brought clarity and made me felt lighter afterwards&rdquo;
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-charcoal/10 flex items-center justify-between">
                <span className="font-serif italic text-sm text-muted-grey">— Anonymous Client</span>
                <span className="text-xs text-muted-grey/70">Verified Session</span>
              </div>
            </article>

            {/* Testimonial 2 */}
            <article className="card p-8 border-l-4 border-burgundy flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-burgundy">Session Feedback</span>
                  <span className="text-sm font-semibold px-2.5 py-1 bg-cream text-charcoal rounded">4.5/5 ✨🌼</span>
                </div>
                <p className="font-serif text-lg leading-relaxed text-charcoal/90">
                  &ldquo;Today was quite good. We worked on the thing and found out a very good solution. It's very comfortable with you , you provide a kind of environment where a person can freely express what they are feeling. I loved every moment of it. The feeling of love is still filling my heart and it's overflowing now. You asked questions today (a little more than the last time) which I liked so much about today's session. It was great and I hope to do more of them in the further future with you.&rdquo;
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-charcoal/10 flex items-center justify-between">
                <span className="font-serif italic text-sm text-muted-grey">— Anonymous Client</span>
                <span className="text-xs text-muted-grey/70">Verified Session</span>
              </div>
            </article>

            {/* Testimonial 3 */}
            <article className="card p-8 border-l-4 border-burgundy flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-burgundy">Session Feedback</span>
                  <span className="text-sm font-semibold px-2.5 py-1 bg-cream text-charcoal rounded">4.6/5 ✨</span>
                </div>
                <p className="font-serif text-lg leading-relaxed text-charcoal/90">
                  &ldquo;It was quite good actually I didn't really expect it but because of it I really started loving myself more and it helped with my daily tasks and routine. Now I feel healthier and disciplined and have a clarity of a lot of things so yeah a big thank you for that&rdquo;
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-charcoal/10 flex items-center justify-between">
                <span className="font-serif italic text-sm text-muted-grey">— Anonymous Client</span>
                <span className="text-xs text-muted-grey/70">Verified Session</span>
              </div>
            </article>
          </div>

          <div className="mt-16 text-center border-t border-charcoal/10 pt-10">
            <p className="text-muted-grey text-sm">All coaching feedback is shared with explicit permission, keeping client identities strictly confidential.</p>
            <div className="mt-6">
              <Link href="/start" className="button button-primary inline-flex">
                Begin Your Coaching Journey
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
