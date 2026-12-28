import Link from "next/link";

export const metadata = { title: "Privacy | No Antenna", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return <main className="legal-page">
    <div className="container">
      <Link className="legal-back button-md" href="/">Back to No Antenna</Link>
      <p className="section-label caption-3">NO ANTENNA / PRIVACY</p>
      <h1 className="heading-2">Privacy notice</h1>
      <p className="body-3">When you request a strategic discussion, we collect the information you enter: your name, email, company, location category, service interest, project description, and preferred time. We use it to review your inquiry and respond to you.</p>
      <h2 className="heading-5">How your inquiry is handled</h2>
      <p className="body-3">The form sends inquiries to antennano@gmail.com using our email delivery provider. Depending on the site configuration, this may be Resend or FormSubmit. If delivery is unavailable, you can open a prefilled email and send it yourself. We do not publish your inquiry or use it as a testimonial.</p>
      <h2 className="heading-5">Analytics and cookies</h2>
      <p className="body-3">If you choose Accept on the cookie notice, we use Google Analytics 4 to understand how visitors use this website, for example which pages are viewed and whether an inquiry is sent. Google Analytics sets cookies named _ga and _ga_ followed by an identifier, and receives your IP address together with device and page-view information. We do not send your name, email address or the text of your inquiry to Google Analytics. We do not use advertising cookies, and we have turned off Google signals and ad personalization.</p>
      <p className="body-3">Google Tag Manager, a tool that manages website tags, is loaded at the same time and only after you choose Accept. If you choose Decline, or make no choice, Google Analytics and Google Tag Manager are not loaded and no analytics cookies are set. You can change your choice at any time with “Cookie settings” in the footer of the home page. Choosing Decline after accepting also removes the analytics cookies this site can access. Google processes analytics data under its own terms.</p>
      <h2 className="heading-5">Job applications</h2>
      <p className="body-3">If you apply for work by email, we receive what you send, such as your name, contact details, CV and links to your work. We use it only to consider you for work at No Antenna, and we do not publish it. Email <a href="mailto:contact@noantenna.com">contact@noantenna.com</a> to ask us to remove your application.</p>
      <h2 className="heading-5">Questions or deletion requests</h2>
      <p className="body-3">Email <a href="mailto:antennano@gmail.com">antennano@gmail.com</a> to ask about your submitted information or request its removal. Include the email address used in your inquiry so we can locate it.</p>
      <p className="body-6 legal-note">Last updated December 28, 2026. This notice describes the current website inquiry form and analytics. It should be reviewed before public launch if the data handling process changes.</p>
    </div>
  </main>;
}
