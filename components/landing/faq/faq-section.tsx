import { FAQ } from "@/lib/landing/faq";
import "./faq.css";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="landing-wrap grid gap-10 pt-20 pb-24 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pt-36 lg:pb-32">
      <h2 id="faq-title" className="landing-h2 lg:sticky lg:top-32 lg:self-start">
        Fair questions before you add another script
      </h2>
      <div>
        {FAQ.map(({ question, answer }, i) => (
          <details key={question} name="landing-faq" open={i === 0} className="faq-item">
            <summary>
              {question}
              <span aria-hidden className="faq-mark" />
            </summary>
            <p className="max-w-[56ch] pr-10 pb-7 text-lg leading-relaxed text-(--ink-soft)">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
