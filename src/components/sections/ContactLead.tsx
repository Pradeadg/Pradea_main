import type { ReactNode } from "react";
import ScrollReveal from "../motion/ScrollReveal";
import styles from "./Contact.module.css";

export default function ContactLead({
  headingId,
  pageHeading = false,
  recruiting = false,
  children,
}: {
  headingId: string;
  pageHeading?: boolean;
  recruiting?: boolean;
  children: ReactNode;
}) {
  const Heading = pageHeading ? "h1" : "h2";

  return (
    <ScrollReveal>
      <Heading id={headingId} className={styles.heading}>
        {recruiting ? (
          <>Open to <span>Product &amp; UI/UX</span> roles.</>
        ) : (
          <>Open to remote <span>Product &amp; UI/UX</span> roles.</>
        )}
      </Heading>
      <p className={styles.intro}>
        {recruiting
          ? "I design digital products from user research through handoff. If you are hiring, I would love to hear about the role."
          : "Also available for select freelance projects. Tell me about the role or product and I’ll reply by WhatsApp or email."}
      </p>
      {children}
    </ScrollReveal>
  );
}
