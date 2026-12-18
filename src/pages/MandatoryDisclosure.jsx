import './MandatoryDisclosure.css'
import PageBanner from '../components/PageBanner'

export default function MandatoryDisclosure() {
  return (
    <main className="disclosure-page">
      <PageBanner title="Mandatory Disclosure" image="./new images/School/AHWS.png" />

      <section className="disclosure-section" id="disclosure">
        <div className="container">
          <h2 className="section-title">CBSE Mandatory Disclosure</h2>
          <div className="divider-line" />
          <p className="disclosure-intro">
            As per the guidelines set by the Central Board of Secondary Education (CBSE), Academic Heights World School provides the following information and documents for public transparency.
          </p>

          <div style={{
            background: '#FFF8E1', 
            border: '1px solid #FFE082', 
            padding: '15px 20px', 
            borderRadius: '8px', 
            margin: '20px 0 30px 0',
            color: '#5D4037'
          }}>
            <strong>📌 CBSE SARAS Administrative Notice:</strong> Official CBSE Affiliation No: <strong>2730105</strong>. School administration is currently coordinating with the CBSE SARAS portal team to update the registered domain listing directly to <code>ahws.edu.in</code>.
          </div>
          
          <div className="md-container">
            <h3 className="md-heading">A. GENERAL INFORMATION</h3>
            <div className="md-table-wrapper">
              <table className="md-table">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Information</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>NAME OF THE SCHOOL</td><td>ACADEMIC HEIGHTS WORLD SCHOOL</td></tr>
                  <tr><td>2</td><td>AFFILIATION NO. (IF APPLICABLE)</td><td>2730105</td></tr>
                  <tr><td>3</td><td>SCHOOL CODE (IF APPLICABLE)</td><td>85200</td></tr>
                  <tr><td>4</td><td>COMPLETE ADDRESS WITH PIN CODE</td><td>SD-QD BLOCK, PITAMPURA, DELHI - 110034</td></tr>
                  <tr><td>5</td><td>PRINCIPAL NAME &amp; QUALIFICATION</td><td>MS. RACHNA ANAND (M.SC. B.ED)</td></tr>
                  <tr><td>6</td><td>SCHOOL EMAIL ID</td><td>info@ahws.edu.in</td></tr>
                  <tr><td>7</td><td>CONTACT DETAILS (LANDLINE/MOBILE)</td><td>49402170</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="md-heading">B. DOCUMENTS AND INFORMATION</h3>
            <div className="md-table-wrapper">
              <table className="md-table">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Documents/Information</th>
                    <th>Links/Upload</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>COPIES OF AFFILIATION/UPGRADATION LETTER AND RECENT EXTENSION OF AFFILIATION, IF ANY</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/affililation%20letter%20upto%202030.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>2</td><td>COPIES OF SOCIETIES/TRUST/COMPANY REGISTRATION/RENEWAL CERTIFICATE, AS APPLICABLE</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/society%20registration.jpg" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>3</td><td>COPY OF NO OBJECTION CERTIFICATE (NOC) ISSUED, IF APPLICABLE, BY THE STATE GOVT./UT</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/copy%20of%20NOCissued%20by%20state%20govt.jpg" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>4</td><td>COPIES OF RECOGNITION CERTIFICATE UNDER RTE ACT, 2009 AND ITS RENEWAL IF APPLICABLE</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/recognition%20letters.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>5</td><td>COPY OF VALID BUILDING SAFETY CERTIFICATE AS PER THE NATIONAL BUILDING CODE</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/Building%20Safety%20Certificate.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>6</td><td>COPY OF VALID FIRE SAFETY CERTIFICATE ISSUED BY THE COMPETENT AUTHORITY</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/Fire%20certificate.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>7</td><td>COPY OF THE DEO CERTIFICATE SUBMITTED BY THE SCHOOL FOR AFFILIATION/UPGRADATION/EXTENSION OF AFFILIATION OR SELF CERTIFICATION BY SCHOOL</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/Self_Certification_Proforma.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>8</td><td>COPIES OF VALID WATER, HEALTH AND SANITATION CERTIFICATES</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/Health%20Certificate.pdf" target="_blank" rel="noopener noreferrer" className="md-link">Health Cert</a> | <a href="./documents%20website/AHWS%20Mandatory%20disclosures/Water_Testing_Report_04-06-2026.pdf" target="_blank" rel="noopener noreferrer" className="md-link">Water Report</a></td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="md-heading">C. RESULT AND ACADEMICS</h3>
            <div className="md-table-wrapper">
              <table className="md-table">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Documents/Information</th>
                    <th>Links/Upload</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>FEE STRUCTURE OF THE SCHOOL</td><td><span style={{ color: '#64748b', fontStyle: 'italic' }}>To be uploaded</span></td></tr>
                  <tr><td>2</td><td>ANNUAL ACADEMIC CALENDAR</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/Academic%20Planner%20for%20Educators%202026-27%20(P).pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>3</td><td>LIST OF SCHOOL MANAGEMENT COMMITTEE (SMC)</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/List%20of%20SMC.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>4</td><td>LIST OF PARENTS TEACHERS ASSOCIATION (PTA) MEMBERS</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/List%20of%20PTA%20MEMBERS.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>5</td><td>LAST THREE-YEAR RESULT OF THE BOARD EXAMINATION AS PER APPLICABILITY</td><td><a href="./documents%20website/AHWS%20Mandatory%20disclosures/Last_Three_Years_CBSE_Result.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                  <tr><td>6</td><td>LIST OF BOOK VENDORS (2026)</td><td><a href="https://ahws.edu.in/newsite/wp-content/uploads/2026/12/book-vendors-list-2026.pdf" target="_blank" rel="noopener noreferrer" className="md-link">View Document</a></td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="md-heading">D. STAFF (TEACHING)</h3>
            <div className="md-table-wrapper">
              <table className="md-table">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Information</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>PRINCIPAL</td><td>MS. RACHNA ANAND (M.SC. B.ED)</td></tr>
                  <tr><td>2</td><td>VICE PRINCIPAL</td><td>-</td></tr>
                  <tr><td>3</td><td>HEADMISTRESS/HEADMASTER</td><td>-</td></tr>
                  <tr><td>4</td><td>TOTAL NO. OF TEACHERS</td><td>23 (PGT - 11, TGT - 4, PRT - 8)</td></tr>
                  <tr><td>5</td><td>TEACHERS SECTION RATIO</td><td>1.5 Teacher per section</td></tr>
                  <tr><td>6</td><td>DETAILS OF SPECIAL EDUCATOR</td><td>DR. RASHMI BAJAJ SINGH</td></tr>
                  <tr><td>7</td><td>DETAILS OF COUNSELLOR &amp; WELLNESS TEACHER</td><td>DR. RASHMI BAJAJ SINGH</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="md-heading">E. SCHOOL INFRASTRUCTURE</h3>
            <div className="md-table-wrapper">
              <table className="md-table">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Information</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>TOTAL CAMPUS AREA OF THE SCHOOL (IN SQRMTR)</td><td>7199</td></tr>
                  <tr><td>2</td><td>NO. AND SIZE OF THE CLASS ROOM (IN SQR MTR)</td><td>40</td></tr>
                  <tr><td>3</td><td>NO. AND SIZE OF LABORATORIES INCLUDING COMPUTER LABS (IN SQRMTR)</td><td>7</td></tr>
                  <tr><td>4</td><td>NO. AND SIZE OF LIBRARY (IN SQRMTR)</td><td>1</td></tr>
                  <tr><td>5</td><td>INTERNET FACILITY (YES/NO)</td><td>YES</td></tr>
                  <tr><td>6</td><td>NO. OF GIRLS TOILETS</td><td>5</td></tr>
                  <tr><td>7</td><td>NO. OF BOYS TOILETS</td><td>5</td></tr>
                  <tr><td>8</td><td>NO. OF CWSN TOILETS</td><td>5</td></tr>
                  <tr><td>9</td><td>LINK OF YOUTUBE VIDEO OF THE INSPECTION OF SCHOOL COVERING THE INFRASTRUCTURE OF THE SCHOOL</td><td><a href="https://drive.google.com/file/d/1yFReqhPbAD5i_xSTceRLWWjjsGPEyLeY/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="md-link">View Inspection Video</a></td></tr>
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}





