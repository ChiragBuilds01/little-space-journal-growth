import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Brain, Compass, Heart, Sprout, CalendarCheck, Sun, Sparkles, Eye, ListChecks, Smile, MessageCircle, Flower2, Moon, Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Cta } from "@/components/site/Cta";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/hero.webp";
import journalImg from "@/assets/journal.webp";
import storyImg from "@/assets/story.webp";
import consultImg from "@/assets/consult.webp";

const TITLE = "Free Digital Journal | Daily Productivity & Self-Growth";
const DESC = "Discover a free daily digital journal designed to help you organize your day, reflect on your thoughts and make time for personal growth.";

const FAQS = [
  ["Is the digital journal really free?", "Yes! Our introductory Daily Digital Journal is completely free to download."],
  ["Do I need to be experienced in journaling?", "Not at all. The journal is designed to be beginner-friendly."],
  ["How much time should I spend journaling?", "There's no fixed rule. Even 5–10 minutes can be a good starting point."],
  ["Can I use the journal on my phone or tablet?", "Yes, provided your device supports the journal's file format and annotation features."],
  ["What if I don't know what to write?", "Start with a simple question: \"What's on my mind today?\" You don't need to write perfectly."],
  ["Do I need to journal every day?", "No. Journaling should feel like a supportive personal habit, not another obligation."],
  ["Is my journal private?", "Your journal entries are your personal space. Store them securely on your own device or preferred storage platform."],
  ["What happens during the free consultation?", "We discuss your interests, journaling goals and the resources that may be useful for you. It is an introductory conversation, not a commitment to purchase."],
] as const;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "free digital journal, daily productivity journal, self-growth journal, digital journaling, self-reflection journal, daily journaling prompts, personal development journal" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", name: "Little Pages", description: "Creating a little space for self-expression, intentional living and everyday growth." },
            { "@type": "WebSite", name: "Little Pages", description: DESC },
            { "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ],
        }),
      },
    ],
  }),
});

const Section = ({ id, className = "", children, label }: { id?: string; className?: string; children: ReactNode; label?: string }) => (
  <section id={id} aria-labelledby={label} className={`px-5 py-20 sm:px-8 md:py-28 ${className}`}>
    <div className="mx-auto max-w-7xl">{children}</div>
  </section>
);

const H2 = ({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) => (
  <h2 id={id} className={`font-serif text-4xl leading-[1.1] text-balance sm:text-5xl lg:text-6xl ${className}`}>{children}</h2>
);

const Quote = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`font-serif text-2xl italic leading-snug text-primary text-balance sm:text-3xl ${className}`}>“{children}”</p>
);

function Index() {
  return (
    <>
      {/* 01 HERO */}
      <section id="top" aria-labelledby="hero-title" className="relative -mt-18 overflow-hidden px-5 pb-20 pt-32 sm:px-8 md:pb-28 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-sand/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow">A little space for you.</p>
            <h1 id="hero-title" className="mt-5 font-serif text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              Make time for yourself, <em className="text-primary">one page</em> at a time.
            </h1>
            <div className="mt-7 max-w-xl space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>Between everything life asks of you, don't forget to make a little space for yourself.</p>
              <p>A space to put your thoughts into words, reflect on your experiences, organize your days and reconnect with who you are.</p>
              <p>Discover a journaling experience designed to make everyday life feel a little more intentional.</p>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Cta action="journal">Get your free digital journal</Cta>
              <Cta action="consult" variant="outline">Book a free consultation</Cta>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">Free to download. Made for your everyday moments.</p>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
              <img src={hero} alt="An open linen journal with handwritten notes beside a tablet showing a daily digital planner, coffee and dried flowers in morning sunlight" width={1100} height={1375} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-3 max-w-[15rem] rounded-2xl bg-card/95 p-4 shadow-card backdrop-blur sm:-left-8">
              <p className="eyebrow text-[0.65rem]">Today's prompt</p>
              <p className="mt-1.5 font-serif text-lg italic leading-snug">“What's on my mind today?”</p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 EMOTIONAL */}
      <Section className="bg-secondary" label="emotion-title">
        <Reveal className="mx-auto max-w-3xl text-center">
          <H2 id="emotion-title">In a world that asks you to do more, take a moment to <em>just be.</em></H2>
          <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Some days, your mind is full of thoughts you cannot quite explain.</p>
            <p>Some days, you have a hundred things to do but barely a moment for yourself.</p>
            <p>And some days, you simply want to sit down, breathe and figure things out.</p>
            <p className="text-foreground">You don't always need a perfect plan or all the answers.</p>
            <p>Sometimes, all you need is a blank page and the freedom to write whatever is on your mind.</p>
          </div>
          <div className="mx-auto my-10 h-px w-24 bg-sand" />
          <Quote>Because making time for yourself should never feel like another task on your to-do list.</Quote>
        </Reveal>
      </Section>

      {/* 03 PROBLEMS */}
      <Section label="problem-title">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Sound familiar?</p>
          <H2 id="problem-title" className="mt-4">Does your everyday life sometimes feel a little overwhelming?</H2>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Brain, "Too many thoughts, too little clarity.", "You have so much on your mind, but finding the words to express it can feel difficult."],
            [Compass, "Planning without direction.", "You make lists, set goals and plan your days, but struggle to stay consistent."],
            [Heart, "Forgetting yourself in the process.", "Between responsibilities, deadlines and everyday routines, personal time often becomes an afterthought."],
            [Sprout, "Wanting to grow but not knowing where to start.", "You want to build better habits, understand your feelings and become more intentional about your life."],
          ].map(([Icon, t, d], i) => {
            const I = Icon as typeof Brain;
            return (
              <Reveal key={t as string} delay={i * 90} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-card transition-transform duration-300 hover:-translate-y-1">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary"><I className="h-5 w-5" /></span>
                  <h3 className="mt-6 text-2xl font-semibold leading-tight">{t as string}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{d as string}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Quote className="mt-14 text-center">You don't need to have everything figured out. You just need a place to begin.</Quote>
      </Section>

      {/* 04 APPROACH */}
      <Section className="bg-secondary" label="approach-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our approach</p>
            <H2 id="approach-title" className="mt-4">Not just about getting things done. It's about making space for yourself.</H2>
            <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>We believe personal growth begins with understanding yourself.</p>
              <p>That's why we bring together two important parts of everyday life: <strong className="font-medium text-foreground">self-reflection and intentional productivity.</strong></p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="font-medium">Our journaling experience is designed to give you a space where you can:</p>
            <ul className="mt-6 space-y-4">
              {[
                "Express your thoughts without worrying about perfect words.",
                "Reflect on your feelings and everyday experiences.",
                "Organize your priorities and make room for what matters.",
                "Recognize small wins and appreciate little moments.",
                "Build meaningful habits at your own pace.",
              ].map((t) => (
                <li key={t} className="flex gap-4 rounded-2xl bg-background/70 p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
            <Quote className="mt-10 text-xl sm:text-2xl">No pressure to be perfect. No race to become someone else. Just a little space to become more connected with yourself.</Quote>
          </Reveal>
        </div>
      </Section>

      {/* 05 FREE JOURNAL */}
      <Section id="journal" label="journal-title">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <img src={journalImg} alt="A tablet showing the Daily Digital Journal with top three priorities, mood check-in and gratitude sections" width={1400} height={1050} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
              <div className="absolute -bottom-8 right-4 w-[min(16rem,70%)] rounded-2xl border border-border bg-card p-5 shadow-card sm:right-8" aria-hidden>
                <p className="font-serif text-lg">Today, 14 Dec</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-primary">Top 3 priorities</p>
                <ol className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                  <li>1. ———————</li><li>2. ———————</li><li>3. ———————</li>
                </ol>
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-primary">Mood</p>
                <p className="mt-1 text-lg tracking-[0.3em]">☀︎ ☁︎ ☂︎ ✿</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <p className="eyebrow">Introducing your FREE Daily Digital Journal</p>
            <H2 id="journal-title" className="mt-4">Your everyday companion, designed around <em className="text-primary">you.</em></H2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>A little space to organize your thoughts, plan your priorities and make time for the things that matter.</p>
              <p>Whether you want to start journaling, bring more structure into your routine or simply spend a few minutes with yourself, this journal is a beautiful place to begin.</p>
            </div>
          </Reveal>
        </div>
        <ul className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            [CalendarCheck, "Daily planning"], [ListChecks, "Top three priorities"], [Smile, "Mood check-in"],
            [MessageCircle, "What's on your mind?"], [Flower2, "Gratitude corner"], [Moon, "End-of-day reflection"],
          ].map(([Icon, t], i) => {
            const I = Icon as typeof Brain;
            return (
              <li key={t as string} className="rounded-2xl border border-border bg-card p-5 text-center shadow-card">
                <span className="font-serif text-sm text-muted-foreground">0{i + 1}</span>
                <I className="mx-auto mt-2 h-6 w-6 text-primary" />
                <p className="mt-3 text-sm font-medium leading-snug">{t as string}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 text-center">
          <Cta action="journal" className="px-10">Get my free journal</Cta>
          <p className="mt-4 text-sm text-muted-foreground">100% free <span aria-hidden>·</span> Beginner-friendly <span aria-hidden>·</span> Digital download</p>
        </div>
      </Section>

      {/* 06 BENEFITS */}
      <Section id="benefits" className="bg-secondary" label="benefits-title">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Why journaling</p>
          <H2 id="benefits-title" className="mt-4">A few minutes of writing can create room for meaningful change.</H2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-6">
          {[
            [Eye, "Find clarity in your thoughts", "Put your thoughts into words and give yourself time to reflect on what's happening in your life."],
            [Compass, "Create more intentional days", "Plan your priorities instead of letting every day pass without direction."],
            [Sun, "Make time for yourself", "Create a small daily ritual that belongs entirely to you."],
            [Sparkles, "Appreciate your progress", "Recognize the little things you accomplish instead of focusing only on what remains unfinished."],
            [Heart, "Understand yourself better", "Notice your thoughts, feelings, patterns and personal goals through regular reflection."],
          ].map(([Icon, t, d], i) => {
            const I = Icon as typeof Brain;
            return (
              <Reveal key={t as string} delay={i * 70} className={i < 3 ? "md:col-span-2" : "md:col-span-3"}>
                <article className="h-full rounded-3xl bg-background p-8">
                  <I className="h-6 w-6 text-primary" />
                  <h3 className="mt-5 text-2xl font-semibold">{t as string}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{d as string}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Quote className="mt-14 text-center">You don't need hours. Start with a few honest minutes.</Quote>
      </Section>

      {/* 07 HOW IT WORKS */}
      <Section label="how-title">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">How it works</p>
          <H2 id="how-title" className="mt-4">Your journey begins with three simple steps.</H2>
        </Reveal>
        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {[
            ["Download your journal", "Get your free digital journal and save it to your preferred device."],
            ["Make a little time for yourself", "Find a comfortable moment in your day. It doesn't have to be perfect or follow a fixed routine."],
            ["Write, reflect and grow", "Use the prompts to organize your thoughts, plan your day and reflect on your experiences."],
          ].map(([t, d], i) => (
            <li key={t}>
              <Reveal delay={i * 100} className="relative border-t border-sand pt-8">
                <span className="font-serif text-6xl text-sand">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-semibold">{t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center"><Cta action="journal">Start your journaling journey</Cta></div>
      </Section>

      {/* 08 STORY */}
      <Section id="story" className="bg-secondary" label="story-title">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <img src={storyImg} alt="Hands writing in a paper notebook at a sunlit wooden table beside a cup of tea" width={1400} height={1750} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Our story</p>
            <H2 id="story-title" className="mt-4">A gentle reminder that you deserve your own time, too.</H2>
            <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>We live in a world that constantly encourages us to be productive, achieve more and keep moving.</p>
              <p>But somewhere between all the responsibilities and expectations, we can forget to check in with ourselves.</p>
              <p>We believe there should be a space where you don't have to achieve anything, prove anything or pretend to have everything figured out.</p>
              <p>A space where you can write freely, celebrate your little victories, acknowledge difficult days and appreciate how far you've come.</p>
              <p>That's the feeling we want every journal to bring into your life.</p>
              <p className="text-foreground">Because your personal growth doesn't need to look like anyone else's.</p>
            </div>
            <Quote className="mt-10">Take your time. Find your words. Make your own journey.</Quote>
          </Reveal>
        </div>
      </Section>

      {/* 09 CONSULTATION */}
      <section id="consultation" aria-labelledby="consult-title" className="bg-deep px-5 py-20 text-deep-foreground sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-sand">Free introductory consultation</p>
            <h2 id="consult-title" className="mt-4 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl lg:text-6xl">Sometimes, a little guidance can help you find your starting point.</h2>
            <div className="mt-8 space-y-4 text-lg leading-relaxed text-deep-foreground/80">
              <p>Not sure where to begin with journaling or how to build a routine that works for you?</p>
              <p className="font-serif text-2xl italic text-deep-foreground">Let's have a conversation.</p>
              <p>Book a free introductory consultation to discuss your interests, understand your goals and explore how journaling can fit into your everyday life.</p>
            </div>
            <ul className="mt-8 space-y-3">
              {[
                "Discuss your personal journaling goals.",
                "Understand how to start a consistent journaling routine.",
                "Explore ways to combine self-reflection and daily productivity.",
                "Get recommendations for journaling resources.",
                "Discover a practical starting point for your journey.",
              ].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-sand" /><span>{t}</span></li>
              ))}
            </ul>
            <div className="mt-10">
              <Cta action="consult" variant="light">Book your free consultation</Cta>
              <p className="mt-4 text-sm text-deep-foreground/70">A friendly introductory conversation. No pressure to purchase anything.</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <img src={consultImg} alt="A laptop showing a beige digital journal on a cream desk with a notebook, coffee and wildflowers in afternoon light" width={1400} height={788} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-[2rem] object-cover sm:aspect-[16/11]" />
            <p className="mt-4 text-xs text-deep-foreground/60">This consultation is a friendly conversation about journaling — not therapy, medical advice or mental-health treatment.</p>
          </Reveal>
        </div>
      </section>

      {/* 10 FAQ */}
      <Section id="faq" label="faq-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">FAQ</p>
            <H2 id="faq-title" className="mt-4">Questions you might have.</H2>
            <p className="mt-6 text-lg text-muted-foreground">Still curious? A free consultation is a lovely place to ask anything else.</p>
          </div>
          <Accordion type="single" collapsible className="divide-y divide-border border-y border-border">
            {FAQS.map(([q, a], i) => (
              <AccordionItem key={q} value={`q${i}`} className="border-0">
                <AccordionTrigger className="py-6 text-left font-serif text-xl hover:no-underline sm:text-2xl">{q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* 11 FINAL CTA */}
      <section aria-labelledby="final-title" className="px-5 pb-24 sm:px-8">
        <Reveal className="mx-auto max-w-5xl rounded-[2.5rem] bg-sand/40 px-6 py-16 text-center sm:px-14 md:py-24">
          <H2 id="final-title">You deserve a little time that's just yours.</H2>
          <div className="mx-auto mt-8 max-w-xl space-y-3 text-lg leading-relaxed text-muted-foreground">
            <p>You don't have to change your entire life today.</p>
            <p className="text-foreground">Start with one page. One thought. One small moment of reflection.</p>
            <p>Give yourself the space to slow down, reconnect and grow.</p>
          </div>
          <Quote className="mt-8">Your next chapter can begin with a single page.</Quote>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Cta action="journal">Get your free digital journal</Cta>
            <Cta action="consult" variant="outline">Book a free consultation</Cta>
          </div>
        </Reveal>
      </section>
    </>
  );
}
