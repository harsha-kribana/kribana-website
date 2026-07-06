import { SectionContainer, SectionHeader, SectionShell } from "@/components/shared";

const faqs = [
  {
    question: "Do you charge per event?",
    answer:
      "No. Meter as much as you want — billions of events cost you nothing. We only take a percentage of revenue you actually bill.",
  },
  {
    question: "What counts as billed revenue?",
    answer:
      "Invoices Kribana issues and collects — subscriptions, usage, credit purchases. Refunds and failed payments don't count against you.",
  },
  {
    question: "Is the agent extra?",
    answer:
      "No. Alert mode is on every plan; full autopilot comes with Mid-size. Its recoveries routinely cover the platform fee on their own.",
  },
  {
    question: "Can I switch payment processors later?",
    answer:
      "Yes — that's the point. Stripe, Razorpay, Adyen, Braintree or several at once. Your pricing, wallets and history stay put when the rails change.",
  },
  {
    question: "What happens as my billed revenue grows?",
    answer:
      "Your rate steps down automatically at volume thresholds — no plan migration, no feature changes. Mid-size and Enterprise tiers unlock as you scale.",
  },
];

export default function PricingFAQ() {
  return (
    <SectionShell variant="soft" padding="standard">
      <SectionContainer className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[420px_1fr] lg:gap-20">
        <SectionHeader
          eyebrow="FAQ"
          title="Fair questions."
          description={
            <>
              Anything else —{" "}
              <a href="mailto:hello@kribana.com" className="font-semibold text-ink">
                hello@kribana.com
              </a>
              .
            </>
          }
          contentClassName="gap-2"
        />
        <div className="flex flex-col">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className={`grid grid-cols-1 gap-4 border-t border-border px-4 py-8 md:grid-cols-[320px_1fr] md:px-0 md:py-7 ${
                index === faqs.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="text-base font-semibold">{faq.question}</span>
              <p className="m-0 text-sm text-text-secondary kb-body-loose">{faq.answer}</p>
            </div>
          ))}
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
