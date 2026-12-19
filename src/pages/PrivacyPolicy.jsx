import PageBanner from '../components/PageBanner'
import './PrivacyPolicy.css'

export default function PrivacyPolicy() {
  return (
    <main className="privacy-page">
      <PageBanner title="Privacy Policy" image="./new images/School/AHWS.png" />

      <section className="pp-intro">
        <div className="container">
          <h2 className="section-title">Our Commitment to Your Privacy</h2>
          <div className="divider-line" />
          <p className="pp-lead">
            Academic Heights World School, Pitampura, New Delhi ("AHWS", "the School", "we", "us") respects the privacy
            of parents, students, job applicants and visitors. This policy explains what personal information we collect
            through this website, why we collect it, how we use and protect it, and the choices you have. By using this
            website or submitting any form on it, you agree to the practices described here.
          </p>
          <span className="pp-date">🗓️ Last updated: 17 December 2026</span>

          <div className="pp-promises">
            <div className="pp-promise">
              <div className="pp-ic">🚫</div>
              <h4>We never sell data</h4>
              <p>Your information is not sold, rented or traded.</p>
            </div>
            <div className="pp-promise">
              <div className="pp-ic">🔐</div>
              <h4>Secure &amp; private</h4>
              <p>HTTPS connections and staff-only access.</p>
            </div>
            <div className="pp-promise">
              <div className="pp-ic">👪</div>
              <h4>Parent consent</h4>
              <p>Children's details come only from parents or guardians.</p>
            </div>
            <div className="pp-promise">
              <div className="pp-ic">✅</div>
              <h4>Your rights</h4>
              <p>Ask to see, correct or delete your data anytime.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pp-body">
        <div className="container">
          <div className="pp-simple">
            <div className="pp-sec" id="pp-1">
              <h3><span>1</span>Information We Collect</h3>
              <p>We collect only the information you choose to give us through the forms on this website:</p>
              <ul>
                <li><strong>Admission Enquiry &amp; Quick Enquiry:</strong> Parent's name, child's name, phone number and the class you are interested in.</li>
                <li><strong>Schedule a School Tour:</strong> Parent's name, child's name, phone number, child's grade and preferred visit date.</li>
                <li><strong>Registration Form:</strong> Student details (name, date of birth, age, gender, category, mother tongue, minority status, class applied for, previous school and class, any special needs, sibling details and transport requirement); parents' names, mobile numbers, e-mail addresses, occupation, designation, office and residential addresses; whether a parent is an alumnus; the student's photograph, parents' signatures and the payment screenshot for the registration fee.</li>
                <li><strong>Contact Us:</strong> Parent's name, child's name, phone number and class.</li>
                <li><strong>Careers:</strong> Your full name, e-mail address, phone number, the position applied for, cover letter and the link to your résumé.</li>
              </ul>
              <p>
                When you browse the website, our hosting server may automatically record basic technical information such
                as your IP address, browser type and the pages visited, for security and to keep the website working
                properly. We do not use this information to identify you.
              </p>
            </div>

            <div className="pp-sec" id="pp-2">
              <h3><span>2</span>How We Use Your Information</h3>
              <ul>
                <li>To respond to your enquiries and call or message you about admissions, school tours and other questions you have asked.</li>
                <li>To process admission registrations, assess eligibility and communicate about the admission process.</li>
                <li>To schedule and confirm campus visits.</li>
                <li>To review job applications and contact shortlisted candidates.</li>
                <li>To maintain records as required by the school's regulatory and affiliation obligations.</li>
                <li>To keep the website secure and improve its working.</li>
              </ul>
              <p>We do not sell, rent or trade your personal information to anyone, and we do not use it for unrelated advertising.</p>
            </div>

            <div className="pp-sec" id="pp-3">
              <h3><span>3</span>Children's Information</h3>
              <p>
                Information about a child (such as name, date of birth, class and photograph) is provided by the parent or
                legal guardian when making an enquiry or registration. By submitting it, the parent or guardian confirms
                that they are authorised to share it and consent to its use for the admission and school-related purposes
                described in this policy.
              </p>
              <p>We handle children's information with extra care and use it only for these purposes.</p>
            </div>

            <div className="pp-sec" id="pp-4">
              <h3><span>4</span>Where Your Information Goes</h3>
              <p>To run these forms, some information is processed by trusted services:</p>
              <ul>
                <li><strong>Google Forms / Google Sheets:</strong> enquiry, school tour, alumni and careers submissions are recorded in the School's Google account so that our admissions and HR teams can follow up.</li>
                <li><strong>WhatsApp:</strong> some forms open WhatsApp on your device with your details pre-filled, so that you can send them to the School's official number (+91 8860455000). The message is sent only if you choose to send it, and WhatsApp's own privacy policy applies to it.</li>
                <li><strong>School web server:</strong> Registration Form submissions, including uploaded photographs and documents, are stored on the School's own website server and may be sent to the School's official e-mail address.</li>
              </ul>
              <p>
                Some pages show embedded content from YouTube (school videos), Google Maps (our location) and a virtual
                campus tour. These services may set their own cookies or collect usage data when you view or play that
                content, under their own privacy policies.
              </p>
            </div>

            <div className="pp-sec" id="pp-5">
              <h3><span>5</span>Cookies</h3>
              <p>
                This website itself does not use advertising or tracking cookies. Embedded third-party content mentioned
                above (YouTube, Google Maps, virtual tour) may place cookies in your browser.
              </p>
              <p>
                You can block or delete cookies through your browser settings; the website will continue to work, though
                some embedded content may not load.
              </p>
            </div>

            <div className="pp-sec" id="pp-6">
              <h3><span>6</span>Data Security</h3>
              <p>
                We use reasonable technical and organisational measures to protect your information, including secure
                (HTTPS) connections, restricted access for authorised staff only, and password-protected systems.
              </p>
              <p>
                However, no method of transmission over the internet is completely secure, and we cannot guarantee
                absolute security.
              </p>
            </div>

            <div className="pp-sec" id="pp-7">
              <h3><span>7</span>How Long We Keep Information</h3>
              <p>
                We keep personal information only for as long as it is needed for the purpose for which it was collected:
                for example, for the admission cycle concerned, or as part of the student's record once a child is
                admitted, or for the period required by applicable law and education regulations.
              </p>
              <p>Information that is no longer needed is deleted or securely disposed of.</p>
            </div>

            <div className="pp-sec" id="pp-8">
              <h3><span>8</span>Your Rights</h3>
              <p>Subject to applicable law, including India's Digital Personal Data Protection Act, 2023, you may:</p>
              <ul>
                <li>Ask what personal information we hold about you or your child.</li>
                <li>Ask us to correct or update inaccurate information.</li>
                <li>Withdraw your consent or ask us to delete your information where it is no longer required, except where we must keep it by law.</li>
                <li>Raise a grievance about how your information has been handled.</li>
              </ul>
              <p>
                To make any of these requests, please contact us using the details below. We may need to verify your
                identity before acting on a request.
              </p>
            </div>

            <div className="pp-sec" id="pp-9">
              <h3><span>9</span>Links to Other Websites</h3>
              <p>
                This website contains links to other websites, such as our social media pages and the 360° App login
                portal. We are not responsible for the privacy practices of those websites, and we encourage you to read
                their privacy policies.
              </p>
            </div>

            <div className="pp-sec" id="pp-10">
              <h3><span>10</span>Changes to This Policy</h3>
              <p>
                We may update this Privacy Policy from time to time. The updated version will be posted on this page with
                a new "Last updated" date.
              </p>
            </div>

            <div className="pp-sec" id="pp-11">
              <h3><span>11</span>Contact Us</h3>
              <p>For any questions, requests or grievances about this Privacy Policy or your personal information, please contact:</p>
              <p>
                <strong>Academic Heights World School</strong><br />
                SD-QD Block, Near TV Tower, Opposite Metro Pillar No: 319, Pitampura, Delhi - 110034<br />
                Phone: <a href="tel:8860455000">8860455000</a> | <a href="tel:01149402170">011-49402170</a><br />
                E-mail: <a href="mailto:info@ahws.edu.in">info@ahws.edu.in</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
