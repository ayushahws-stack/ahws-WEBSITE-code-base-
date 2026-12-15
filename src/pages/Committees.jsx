import './Committees.css';
import PageBanner from '../components/PageBanner';

export default function Committees() {
  return (
    <main className="committees-page">
      <PageBanner
        title="Safety & Committees"
        image="./new images/School/Campus/CAM  1 1902T01.JPG"
      />
      
      <section className="committees-intro" id="overview">
        <div className="container">
          <div className="notice-box">
            <span className="notice-icon">🛡️</span>
            <p>
              <strong>Notice:</strong> The safety and well-being of our learners is our highest priority. The following committees are active as per the guidelines.{' '}
              <a href="./documents%20website/AHWS_School_Committees.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'underline', marginLeft: '6px' }}>
                📄 Download Official Committees Document (PDF)
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="committees-section" id="committees-list">
        <div className="container">
          <div className="committees-grid">

            {/* Transport Safety Committee */}
            <div className="committee-card fade-in-up">
              <div className="committee-card-header">
                <h3><span className="emoji">🚌</span> Transport Safety Committee</h3>
                <p className="subtitle">Safe Commute, Route Monitoring &amp; Supervision</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Member &amp; Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Ms. Rachna Anand</td><td>Head of School — Overall supervision</td></tr>
                    <tr><td>Mr. Deepak</td><td>Transport In-charge — Coordination &amp; records</td></tr>
                    <tr><td>Mr. Jitender</td><td>Estate In-charge — Route monitoring &amp; surprise checks</td></tr>
                    <tr><td>Mr. Sachin Solanki</td><td>Teacher — Student safety &amp; discipline</td></tr>
                    <tr><td>Ms. Sahibjeet</td><td>Coordinator — Overall supervision &amp; addressing parent concerns</td></tr>
                    <tr><td>Mr. Suresh</td><td>Private Van Representative — Private van monitoring</td></tr>
                    <tr><td>Ms. Babita</td><td>Parent — Feedback</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Disciplinary Committee */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.05s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">🛑</span> Disciplinary Committee</h3>
                <p className="subtitle">Conduct, Fairness &amp; Resolution</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Designation &amp; Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Ms. Rachna Anand</td><td>Principal — Final decision &amp; approval</td></tr>
                    <tr><td>Ms. Sudha</td><td>Teacher — Coordination &amp; documentation</td></tr>
                    <tr><td>Mr. Nitin</td><td>Inquiry Teacher</td></tr>
                    <tr><td>Ms. Meenu</td><td>Admin</td></tr>
                    <tr><td>Dr. Rashmi Bajaj Singh</td><td>Counsellor — Counselling &amp; awareness</td></tr>
                    <tr><td>Ms. Neha</td><td>Parent Member — Neutral perspective</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Anti-Bullying Committee */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.1s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">🤝</span> Anti-Bullying Committee</h3>
                <p className="subtitle">Zero-Tolerance Campus Respect &amp; Care</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Position &amp; Designation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Ms. Rachna Anand</td><td>Chairperson — Principal</td></tr>
                    <tr><td>Dr. Rashmi Bajaj Singh</td><td>Counsellor — Coordinator</td></tr>
                    <tr><td>Ms. Ritika Gupta</td><td>Teacher — PGT</td></tr>
                    <tr><td>Ms. Meenu Marwah</td><td>Teacher — Admin</td></tr>
                    <tr><td>Mr. Nitin</td><td>Teacher — PET</td></tr>
                    <tr><td>Ms. Vinay Kumar Midha</td><td>Member — Parent</td></tr>
                    <tr><td>Dhiren Suri</td><td>Member — Student</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Cyber Safety Committee */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.15s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">💻</span> Cyber Safety Committee</h3>
                <p className="subtitle">Digital Citizenship &amp; Online Protection</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Member</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Ms. Rachna Anand</td><td>Head of School</td></tr>
                    <tr><td>Mr. Deepak</td><td>IT Teacher</td></tr>
                    <tr><td>Ms. Nidhi</td><td>Teacher</td></tr>
                    <tr><td>Dr. Rashmi Bajaj Singh</td><td>Counsellor</td></tr>
                    <tr><td>Mr. Rajesh Kumar Singh</td><td>Parent</td></tr>
                    <tr><td>Ayush Parashar</td><td>Student</td></tr>
                    <tr><td>Devanshi Nagar</td><td>Student</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* School Safety Committee */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.2s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">🛡️</span> School Safety Committee</h3>
                <p className="subtitle">Holistic Campus Safety Audit Team</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Designation &amp; Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Ms. Rachna Anand</td><td>Head of School (HOS) — Chairperson</td></tr>
                    <tr><td>Ms. Veena Bajpai</td><td>Senior Teacher — Member</td></tr>
                    <tr><td>Ms. Archana</td><td>Primary Teacher — Member</td></tr>
                    <tr><td>Ms. Kusum</td><td>Nursery Teacher — Member</td></tr>
                    <tr><td>Ms. Nishi Chauhan</td><td>Parent — Member</td></tr>
                    <tr><td>Ms. Babita</td><td>Parent — Member</td></tr>
                    <tr><td>Ms. Pooja Khowal</td><td>Parent — Member</td></tr>
                    <tr><td>Mr. Rajesh Kumar Singh</td><td>Parent — Member</td></tr>
                    <tr><td>Anvi</td><td>Student (Class X) — Student Representative</td></tr>
                    <tr><td>Shivam</td><td>Student (Class X) — Student Representative</td></tr>
                    <tr><td>Dhruv</td><td>Student (Class XI) — Student Representative</td></tr>
                    <tr><td>Hiten</td><td>Student (Class XII) — Student Representative</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* POCSO Committee */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.25s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">👧👦</span> POCSO Committee</h3>
                <p className="subtitle">Protection of Children from Sexual Offences</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Position &amp; Designation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Ms. Rachna Anand</td><td>Chairperson — Principal</td></tr>
                    <tr><td>Dr. Rashmi Bajaj Singh</td><td>Counsellor — Coordinator</td></tr>
                    <tr><td>Ms. Davinder</td><td>Teacher — PGT</td></tr>
                    <tr><td>Mr. Deepak</td><td>Teacher — TGT</td></tr>
                    <tr><td>Ms. Anita</td><td>Parent Member</td></tr>
                    <tr><td>Ms. Deepshikha Gupta</td><td>Social Worker</td></tr>
                    <tr><td>Mansi Yadav</td><td>Student Member</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Child Protection Committee */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.3s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">🫶</span> Child Protection Committee</h3>
                <p className="subtitle">Learner Safeguarding &amp; Welfare</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Position &amp; Designation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Ms. Rachna Anand</td><td>Chairperson — Principal</td></tr>
                    <tr><td>Ms. Sahibjeet</td><td>Nodal Teacher — Coordinator</td></tr>
                    <tr><td>Mr. Adesh Jain</td><td>Parent Member</td></tr>
                    <tr><td>Ms. Jyoti Sahu</td><td>Parent Member</td></tr>
                    <tr><td>Dr. Rashmi Bajaj Singh</td><td>School Counsellor</td></tr>
                    <tr><td>Ms. Deepshikha Gupta</td><td>Social Worker</td></tr>
                    <tr><td>Anshika Ray</td><td>Student Representative</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* School Disaster Management Committee (SDMC) */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.35s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">🚨</span> School Disaster Management Committee (SDMC)</h3>
                <p className="subtitle">Primary Authority for School Safety (SDMP)</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Designation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Ms. Rachna Anand</td><td>Principal</td></tr>
                    <tr><td>Ms. Sahibjeet Kaur</td><td>Academic &amp; Operational Leader</td></tr>
                    <tr><td>Mr. Yogesh Aggarwal</td><td>Education Officer / Deputy Education Officer (Zone)</td></tr>
                    <tr><td>Mr. Manoj Kumar</td><td>Parent Teacher Association President</td></tr>
                    <tr><td>Dhiren Suri</td><td>Student — Head Boy</td></tr>
                    <tr><td>Aakriti Jain</td><td>Student — Head Girl</td></tr>
                    <tr><td>District Disaster Management</td><td>Representative of Relief / Revenue / Disaster Management Dept.</td></tr>
                    <tr><td>Fire Officer</td><td>Representative of Fire Services (Closest Fire Station)</td></tr>
                    <tr><td>SHO Maurya Enclave</td><td>Representative of Police (Closest Police Station)</td></tr>
                    <tr><td>CMO MM Jain Hospital</td><td>Representative of Health Department (Local Doctor)</td></tr>
                    <tr><td>Warden Civil Defence</td><td>Warden from Civil Defence</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* SDMP Response Teams */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.4s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">🧯</span> SDMP Disaster &amp; Emergency Response Teams</h3>
                <p className="subtitle">Disaster Response, Evacuation, Fire Safety, First Aid &amp; Site Security</p>
              </div>
              <div className="committee-card-body">
                <table className="committee-table">
                  <thead>
                    <tr>
                      <th>Unit / Lead</th>
                      <th>Key Members &amp; Roles</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>Disaster Teams &amp; Response</strong></td><td>Mr. Deepak (Team Leader), Ms. Ritika, Ms. Sapna, Ms. Meenu Marwah, Mr. Vinay, Mr. Narayan, Ms. Sahibjeet, Ms. Muskan</td></tr>
                    <tr><td><strong>Evacuation Team</strong></td><td>Mr. Mohit (Team Leader), Mr. Saurabh Pandey, Ms. Mansi Bura, Mr. Vinay, Ms. Archna Dhawan</td></tr>
                    <tr><td><strong>Fire Safety Team</strong></td><td>Mr. Jitender (Fire Officer), Mr. Manish (Extinguisher Handler), Mr. Narayan (Fire Alarm Operator), Mr. Sachin (Exit Gate In-Charge)</td></tr>
                    <tr><td><strong>First Aid Team</strong></td><td>Mr. Nitin Jangra (Coordinator), Ms. Veena (Nurse), Mr. Jitender, Ms. Mansi Bura, Ms. Meenu Marwah, Ms. Sachin</td></tr>
                    <tr><td><strong>Site Security Team</strong></td><td>Mr. Jitender (Team Leader — Site Security Head)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Grievance Redressal */}
            <div className="committee-card fade-in-up" style={{animationDelay: '0.45s'}}>
              <div className="committee-card-header">
                <h3><span className="emoji">📞</span> Grievance Redressal Cell</h3>
                <p className="subtitle">We are here to listen and help</p>
              </div>
              <div className="committee-card-body grievance-info">
                <p>Parents and learners can reach out to the Grievance Redressal Cell for any concerns regarding academics, administration or safety.</p>
                <div className="contact-methods">
                  <div className="contact-method">
                    <strong>Email:</strong> <a href="mailto:info@ahws.edu.in" style={{ color: 'var(--primary)', fontWeight: 600 }}>info@ahws.edu.in</a>
                  </div>
                  <div className="contact-method">
                    <strong>Suggestion Box:</strong> Located near the main gate
                  </div>
                  <div className="contact-method">
                    <strong>Meeting:</strong> Walk-in hours every Friday, 2 PM - 4 PM
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
