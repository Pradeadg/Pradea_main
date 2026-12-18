import { profile } from "@/data/profile";
import { MOVED_SECTION_LINKS } from "@/data/site";
import ContactLead from "./ContactLead";
import SmartBtn from "../ui/SmartBtn";
import styles from "./Contact.module.css";

export default function ContactInvitation({ recruiting = false }: { recruiting?: boolean }) {
  return (
    <section id="contact-cta" className="section" aria-labelledby="contact-cta-heading">
      <div className="container">
        <div className={styles.invitationCard}>
          <ContactLead headingId="contact-cta-heading" recruiting={recruiting}>
            <div className={styles.invitationAction}>
              {recruiting ? (
                <SmartBtn href={`mailto:${profile.email}`}>Email me</SmartBtn>
              ) : (
                <SmartBtn href={MOVED_SECTION_LINKS.contact}>Get in touch</SmartBtn>
              )}
            </div>
          </ContactLead>
        </div>
      </div>
    </section>
  );
}
