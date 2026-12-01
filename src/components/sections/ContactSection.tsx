import ContactCard from "@/components/ContactCard";
import SectionWrapper from "@/components/SectionWrapper";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail, FiFileText } from "react-icons/fi";

const ContactSection = () => {
  return (
    <SectionWrapper
      title={{
        eyebrow: "07 / Contact",
        header: "Get in touch",
        description:
          "I'm looking for Summer 2027 internships in systems and trading infrastructure. Email is the fastest way to reach me.",
      }}
    >
      <div className="flex w-full flex-col items-center px-5 pb-16 sm:px-0">
        <div className="w-full max-w-[560px] space-y-5">
          <ContactCard
            title="Email"
            icon={<FiMail aria-hidden="true" />}
            href="mailto:liam.galvin@bell.net"
          >
            liam.galvin@bell.net
          </ContactCard>
          <ContactCard
            title="Resume"
            icon={<FiFileText aria-hidden="true" />}
            href="/resume.pdf"
          >
            resume.pdf
          </ContactCard>
          <ContactCard
            title="LinkedIn"
            icon={<FaLinkedin aria-hidden="true" />}
            href="https://www.linkedin.com/in/william-galvin-ba065b207/"
          >
            william-galvin
          </ContactCard>
          <ContactCard
            title="GitHub"
            icon={<FaGithub aria-hidden="true" />}
            href="https://github.com/WilliammGalvin"
          >
            WilliammGalvin
          </ContactCard>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
