import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const documents = [
  {
    label: "Parents' Rights",
    href: "https://thecottageplayhouse.com/oakland/wp-content/uploads/2014/09/CottagePlayhouse_ParentsRights.pdf",
  },
  {
    label: "Personal Rights",
    href: "https://thecottageplayhouse.com/oakland/wp-content/uploads/2014/09/CottagePlayhouse_PersonalRights.pdf",
  },
  {
    label: "Identification and Emergency Information (LIC700)",
    href: "https://thecottageplayhouse.com/oakland/wp-content/uploads/2014/09/CottagePlayhouse_IDEmergency.pdf",
  },
  {
    label: "Consent for Emergency Medical Treatment (LIC627)",
    href: "https://thecottageplayhouse.com/oakland/wp-content/uploads/2014/09/CottagePlayhouse_MedicalConsent.pdf",
  },
  {
    label: "Child's Preadmission Health History (LIC702)",
    href: "https://thecottageplayhouse.com/oakland/wp-content/uploads/2014/09/CottagePlayhouse_ChildHealthHistory.pdf",
  },
  {
    label: "Photo Permission Slip",
    href: "https://thecottageplayhouse.com/oakland/wp-content/uploads/2014/09/CottagePlayhouse_PhotoPermissionSlip.pdf",
  },
  {
    label: "Parent-Provider Agreement Signature Page",
    href: "https://thecottageplayhouse.com/oakland/wp-content/uploads/2016/06/CottagePlayhouse_ParentProviderAgreement2016.pdf",
  },
];

export default function EnrollmentPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* Page hero banner */}
        <div
          style={{
            backgroundColor: "var(--coral)",
            padding: "3rem 2rem",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              color: "#ffffff",
              fontFamily: "var(--font-playfair-display), serif",
              marginBottom: "0.75rem",
            }}
          >
            Enrollment
          </h1>
          <p
            style={{
              color: "#ffffff",
              opacity: 0.9,
              fontFamily: "var(--font-nunito-sans), sans-serif",
              fontSize: "1.1rem",
            }}
          >
            We welcome families throughout the year based on availability
          </p>
        </div>

        {/* How to Enroll section */}
        <section style={{ backgroundColor: "#ffffff", padding: "4rem 2rem" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-playfair-display), serif",
                color: "var(--ink)",
                marginBottom: "1.5rem",
              }}
            >
              Application Procedure for New Families
            </h2>
            <p
              style={{
                fontFamily: "var(--font-nunito-sans), sans-serif",
                color: "var(--ink)",
                fontSize: "1.05rem",
                lineHeight: 1.9,
                marginBottom: "1.5rem",
              }}
            >
              The Cottage Playhouse has open and rolling admissions throughout
              the year based on availability. Interested families should set up
              an appointment for a tour to view the space, meet the teachers, see
              how your child does in the environment, discuss the program and
              ensure it is a good match for your family.
            </p>
            <p
              style={{
                fontFamily: "var(--font-nunito-sans), sans-serif",
                color: "var(--ink)",
                fontSize: "1.05rem",
                lineHeight: 1.9,
                marginBottom: "2.5rem",
              }}
            >
              Once the tour has been completed an application form can be filled
              out and submitted. Once your child has been accepted into the
              program, these documents need to be completed and returned along
              with your child&apos;s current immunization record and deposit.
            </p>

            {/* Required Documents */}
            <h3
              style={{
                fontFamily: "var(--font-playfair-display), serif",
                color: "var(--ink)",
                marginBottom: "1.25rem",
              }}
            >
              Required Documents
            </h3>
            <div>
              {documents.map((doc) => (
                <a
                  key={doc.href}
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-link"
                  style={{
                    display: "block",
                    backgroundColor: "var(--soft-yellow)",
                    borderRadius: "0.75rem",
                    padding: "1rem 1.5rem",
                    marginBottom: "0.75rem",
                    color: "var(--teal)",
                    fontWeight: 600,
                    fontFamily: "var(--font-nunito-sans), sans-serif",
                    textDecoration: "none",
                    transition: "background-color 0.2s ease",
                  }}
                >
                  {doc.label} ↓
                </a>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        .doc-link:hover {
          background-color: var(--teal-light) !important;
        }
      `}</style>
    </>
  );
}
