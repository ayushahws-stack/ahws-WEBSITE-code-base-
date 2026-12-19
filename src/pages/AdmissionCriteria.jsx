import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import './AdmissionCriteria.css'

const SCHEDULE_ROWS = [
  ['01', 'Commencement of Uploading the criteria and their points (mentioned at point 11) alongwith the Format-1 (mentioned at point No. 5) in the module of the Department at the links provided.', '23.11.2026 (Monday)'],
  ['02', 'Commencement of admission process and availability of forms', '01.12.2026 (Tuesday)'],
  ['03', 'Last date of submission of application forms in schools', '28.12.2026 (Monday)'],
  ['04', 'Uploading details of children/applicants who applied to the school for admission under Open Seats along with the marks/points awarded to each child/applicant', '04.01.2027 (Monday)'],
  ['05', 'Resolution of queries/objection of parents, if any (by written/email/verbal interaction) regarding allotment of points to their wards.', '05.01.2027 (Tuesday) - 11.01.2027 (Monday)'],
  ['06', 'Display and uploading of final marks/points (as per points system) awarded to each of the child after resolution of queries of parents who applied for admission under open seats.', '12.01.2027 (Tuesday)'],
  ['07', "The date for displaying the first list of selected children (including Waiting List, if any) along with marks/points awarded under school's points system.", '20.01.2027 (Wednesday)'],
  ['08', 'Resolution of queries of parents, if any (by written/email/verbal interaction) regarding allotment of marks/points awarded to their wards in the first list.', '21.01.2027 (Thursday) - 28.01.2027 (Thursday)'],
  ['09', "The date for displaying the second list, (if any) of selected children (including Waiting list) along with marks/points awarded under school's points system.", '05.02.2027 (Friday)'],
  ['10', 'Resolution of queries of parents, if any (by written/email/verbal interaction) regarding allotment of marks/points awarded to their wards in the second list.', '06.02.2027 (Saturday) - 12.02.2027 (Friday)'],
  ['11', 'SUBSEQUENT list of admission, if any.', '22.02.2027 (Monday)'],
  ['12', 'Closure of admission process', '12.03.2027 (Friday)'],
]

const POINTS_ROWS = [
  ['1', 'DISTANCE FROM RESIDENCE TO SCHOOL 0-5 KM', '70'],
  ['2', 'DISTANCE FROM RESIDENCE TO SCHOOL 5-10 KM', '60'],
  ['3', 'DISTANCE FROM RESIDENCE TO SCHOOL ABOVE 10 KM', '50'],
  ['4', 'ALUMNI (PARENTS)', '10'],
  ['5', 'GIRL CHILD/ SINGLE CHILD', '10'],
  ['6', 'SIBLING', '10'],
]

export default function AdmissionCriteria() {
  return (
    <main className="admission-criteria-page">
      <PageBanner title="Admission Criteria" image="./new images/School/Campus/624A2934.jpg" />

      <section className="ac-hero-wrap">
        <div className="container">
          <h2 className="ac-session-title">
            ADMISSION FOR THE SESSION 2027 – 2028
            <br />
            Entry Level Class – Pre-School (Nursery)
          </h2>
          <span className="ac-category-badge">General Category</span>
        </div>
      </section>

      <section className="ac-section">
        <div className="container">
          {/* Admission Schedule */}
          <div className="ac-card">
            <h3 className="ac-heading">ADMISSION SCHEDULE 2027–2028</h3>
            <div className="ac-seats-note">No. of General Seats (Open Category) - 37</div>
            <div className="ac-table-wrap">
              <table className="ac-table">
                <thead>
                  <tr>
                    <th className="ac-col-sno">S. No</th>
                    <th>Particulars</th>
                    <th className="ac-col-date">Time Schedule</th>
                  </tr>
                </thead>
                <tbody>
                  {SCHEDULE_ROWS.map(([sno, particulars, schedule]) => (
                    <tr key={sno}>
                      <td className="ac-col-sno">{sno}</td>
                      <td>{particulars}</td>
                      <td className="ac-col-date">{schedule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Points Criteria */}
          <div className="ac-card">
            <h3 className="ac-heading">POINTS CRITERIA FOR ADMISSION 2027–28</h3>
            <div className="ac-table-wrap">
              <table className="ac-table">
                <thead>
                  <tr>
                    <th className="ac-col-sno">S. No</th>
                    <th>Criteria</th>
                    <th className="ac-col-points">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {POINTS_ROWS.map(([sno, criteria, points]) => (
                    <tr key={sno}>
                      <td className="ac-col-sno">{sno}</td>
                      <td><strong>{criteria}</strong></td>
                      <td className="ac-col-points">{points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Registration */}
          <div className="ac-card">
            <h3 className="ac-heading">Registration</h3>
            <p className="ac-text">
              Registration Form for the General Category (Open Seats) is available at the school Reception on all
              working days between 8:00 AM to 4:00 PM.
              <br />
              The Registration forms are also available through the Online mode on the school website (
              <Link to="/admission#registration-form">Registration Form</Link>).
              <br />
              Printed Registration Form for physical submission is mandatory.
            </p>

            <h3 className="ac-heading" style={{ marginTop: '24px' }}>Important</h3>
            <ol className="ac-list">
              <li>There are three steps of registration [Step 1] [Step 2] [Step 3 – Registration Complete].</li>
              <li>Registration will only be considered complete when you receive a Registration Number after completion of Step 3.</li>
              <li>It is mandatory for the applicant to take a printout of Step 3 carrying the Registration Number on it.</li>
              <li>Physical submission of the hard copy/printout of the registration Acknowledgement Slip/Registration Confirmation Page is mandatory.</li>
              <li>Duplicate registration will automatically amount to the cancellation of any one of the registrations of the applicant.</li>
            </ol>

            <div className="ac-table-wrap">
              <table className="ac-table">
                <tbody>
                  <tr>
                    <td className="ac-col-sno">i</td>
                    <td>
                      <strong>FOR ALL APPLICANTS</strong>
                      <br />
                      Birth Certificate issued by the Municipal Corporation with the correct NAME of the child mentioned on the certificate.
                    </td>
                  </tr>
                  <tr>
                    <td className="ac-col-sno">ii</td>
                    <td>
                      <strong>FOR ALL APPLICANTS — Proof of residence (Minimum 2 out of the following)</strong>
                      <ol className="ac-sublist">
                        <li>Aadhar Card / Unique Identity Card in the name of any of the parents.</li>
                        <li>Electricity Bill / MTNL Telephone Bill / Water Bill / Passport in the name of any of the parents or child.</li>
                        <li>Voter Identity Card / EPIC of any of the parents.</li>
                        <li>Domicile certificate of child or his / her parents.</li>
                        <li>Ration card / Smart Card issued in the name of parents (mother / father having the name of the child.)</li>
                      </ol>
                    </td>
                  </tr>
                  <tr>
                    <td className="ac-col-sno">iii</td>
                    <td>
                      <strong>FOR SIBLING</strong> - A copy of the latest <strong>Fee Deposit Receipt of the sibling</strong> for the Academic Session 2026-2027 must be submitted.
                    </td>
                  </tr>
                  <tr>
                    <td className="ac-col-sno">iv</td>
                    <td>
                      <strong>FOR ALUMNI</strong> - A copy of the pass certificate / marks sheet of Class XII issued by CBSE is required.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ol className="ac-list" style={{ marginTop: '14px' }}>
              <li>The school cannot be held legally responsible for any mismatch/lapse made by the applicant.</li>
            </ol>
          </div>

          {/* Essential Documents */}
          <div className="ac-card">
            <h3 className="ac-heading">Essential Documents Required</h3>
            <p className="ac-text">
              The applicants shall submit a set of SELF-ATTESTED photocopies of the documents listed above, and produce
              the relevant original documents for the verification of the same as and when required by the school.
            </p>
            <div className="ac-warning-note">
              <strong>NOTE:</strong> Only the documents, which are mentioned in the above table will be accepted.
              Notarised Documents will not be accepted. Registration / Acknowledgement slip of the Aadhar Card / any
              other such documents will not be accepted.
            </div>
          </div>

          {/* Letter of Undertaking */}
          <div className="ac-card">
            <h3 className="ac-heading">LETTER OF UNDERTAKING</h3>
            <ol className="ac-list">
              <li>
                Admission to the school is subject to verification of the documents listed above, and submission of a
                letter of undertaking, self-attested by both the parents in front of the school admission verification
                team. The undertaking would require a clear certification from the parents that the information provided
                is correct and that the documents submitted are true copies of the original.
              </li>
              <li>
                This undertaking will also imply that the parents accept the decision of the school to cancel the
                registration / admission as final and binding, if at any given time any information or document submitted
                is found to be wrong / fake / false / incorrect.
              </li>
              <li>
                Both the above-mentioned criteria will be strictly followed. Kindly note the admission schedule and list
                of documents to be submitted very carefully.
              </li>
            </ol>
          </div>

          {/* Steps Involved */}
          <div className="ac-card">
            <h3 className="ac-heading">Steps involved in the Admission Process for GENERAL CATEGORY</h3>
            <p className="ac-text">
              At the first instance, the names of the ‘SHORT-LISTED’ applicants who have higher points (above the cut-off
              i.e. above the points of other applicants) will be displayed on the school website – www.ahws.edu.in
              <br />
              The ‘GENERAL Category LIST FOR DRAW OF LOTS’ (for applicants with same points in a tie for the remaining
              seats) will also be displayed on the school website – www.ahws.edu.in
            </p>
            <ol className="ac-list">
              <li>
                Criteria for Twins: In the case of twins, if one is selected the other twin will get consideration. In a
                situation of draw of lots, the names of both will be considered in a single chit. In case one of the
                twins is selected in the draw of lots, the other twin automatically gets admitted / waitlisted.
              </li>
              <li>
                The details and schedule (date, time &amp; venue) of the ‘GENERAL CATEGORY DRAW OF LOTS’ will be available on
                the school website www.ahws.edu.in. Kindly note that SMS and/or Email will not be sent separately to
                intimate the same.
              </li>
              <li>The draw of lots will be held in the public view of parent-applicants and with complete transparency.</li>
              <li>
                The date and time (schedule) for the verification of documents for applicants within the cut off limit
                will be intimated by the school.
              </li>
              <li>
                The school will not accept any request for a change of date or time of verification. Do not miss the
                schedule sent by the school. Requests for an alternate date for verification of documents will not be
                entertained.
              </li>
              <li>The verification process of the documents will be held in the School as per the assigned date &amp; time.</li>
              <li>
                Please note – All the correspondence will only be through email. The email(s) will be sent on the email
                id(s) given in the registration form. Check your email frequently and be alert. No SMS or telephonic call
                will be made by the school. No request for change of date and time will be entertained.
              </li>
              <li>
                Both parents must be present in the school for verification of documents. They must carry the original
                documents and a photocopy of the above-listed documents and self-attest them in the presence of the
                school admission verification team. The parents will also be required to sign an undertaking.
              </li>
              <li>
                In case, the parents of the applicant do not report for the verification of documents on the assigned
                date and time, their application will stand cancelled without any further intimation from the school.
              </li>
              <li>
                FIRST LIST – The First List of PROVISIONALLY SELECTED CHILDREN &amp; WAITLISTED CHILDREN will be displayed
                on the school website for further completion of formalities i.e. filling up of the Admission Form,
                submission of true copies, verification of original certificates, medical formalities and fee deposit.
              </li>
              <li>
                SECOND LIST – After assessing the vacancies, the Second List (if any) of PROVISIONALLY SELECTED CHILDREN
                will be declared as per schedule. Accordingly, the positions of the waitlisted children under the
                GENERAL CATEGORY LIST will move up. In case of any further vacancies, subsequent list(s) will be
                declared.
              </li>
              <li>All admissions will close on 19th March 2026.</li>
            </ol>
          </div>
        </div>
      </section>

      <div className="ac-cta-wrap">
        <Link to="/admission#registration-form" className="ac-reg-btn">
          REGISTRATION FORM →
        </Link>
      </div>
    </main>
  )
}
