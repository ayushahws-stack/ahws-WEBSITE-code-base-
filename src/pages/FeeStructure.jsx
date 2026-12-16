
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import './FeeStructure.css';

const FEE_STRUCTURES = [
  {
    id: 'play-class',
    tabLabel: 'Play Class',
    classLabel: 'Class : Play Class',
    grandTotal: '1,25,725',
    groups: [
      {
        durationTotal: '₹ 725 / One time',
        rows: [
          { particulars: 'Registration Fee', amount: '₹ 25', periodicity: 'One Time', totalHead: '₹ 25' },
          { particulars: 'Admission Fee', amount: '₹ 200', periodicity: 'One Time', totalHead: '₹ 200' },
          { particulars: 'Caution Fee (Refundable)', amount: '₹ 500', periodicity: 'One Time', totalHead: '₹ 500' },
        ],
      },
      {
        durationTotal: '₹ 35,000 / Annual',
        rows: [
          { particulars: 'Annual Fee', amount: '₹ 20,000', periodicity: 'Annual', totalHead: '₹ 20,000' },
          { particulars: 'Books & Uniform (one set)', amount: '₹ 15,000', periodicity: 'Annual', totalHead: '₹ 15,000' },
        ],
      },
      {
        durationTotal: '₹ 7,500 / Month',
        rows: [
          { particulars: 'Tuition Fee', amount: '₹ 7,500', periodicity: 'Monthly', totalHead: '₹ 90,000' },
        ],
      },
    ],
  },
  {
    id: 'nursery-ii',
    tabLabel: 'Nursery - II',
    classLabel: 'Class : Nursery - II',
    grandTotal: '1,71,800',
    groups: [
      {
        durationTotal: '₹ 725 / One time',
        rows: [
          { particulars: 'Registration Fee', amount: '₹ 25', periodicity: 'One Time', totalHead: '₹ 25' },
          { particulars: 'Admission Fee', amount: '₹ 200', periodicity: 'One Time', totalHead: '₹ 200' },
          { particulars: 'Caution Fee (Refundable)', amount: '₹ 500', periodicity: 'One Time', totalHead: '₹ 500' },
        ],
      },
      {
        durationTotal: '₹ 57,975 / Annual',
        rows: [
          { particulars: 'Development Fee', amount: '₹ 10,725', periodicity: 'Annual', totalHead: '₹ 10,725' },
          { particulars: 'Annual Fee', amount: '₹ 39,000', periodicity: 'Annual', totalHead: '₹ 39,000' },
          { particulars: 'Term Fee', amount: '₹ 8,250', periodicity: 'Annual', totalHead: '₹ 8,250' },
        ],
      },
      {
        durationTotal: '₹ 9,425 / Month',
        rows: [
          { particulars: 'Tuition Fee', amount: '₹ 8,250', periodicity: 'Monthly', totalHead: '₹ 99,000' },
          { particulars: 'Activity Fee', amount: '₹ 800', periodicity: 'Monthly', totalHead: '₹ 9,600' },
          { particulars: 'Computer Fee', amount: '₹ 375', periodicity: 'Monthly', totalHead: '₹ 4,500' },
        ],
      },
    ],
  },
  {
    id: 'iii-x',
    tabLabel: 'Class III - X',
    classLabel: 'Class : III - X',
    grandTotal: '1,74,300',
    groups: [
      {
        durationTotal: '₹ 725 / One time',
        rows: [
          { particulars: 'Registration Fee', amount: '₹ 25', periodicity: 'One Time', totalHead: '₹ 25' },
          { particulars: 'Admission Fee', amount: '₹ 200', periodicity: 'One Time', totalHead: '₹ 200' },
          { particulars: 'Caution Fee (Refundable)', amount: '₹ 500', periodicity: 'One Time', totalHead: '₹ 500' },
        ],
      },
      {
        durationTotal: '₹ 60,475 / Annual',
        rows: [
          { particulars: 'Development Fee', amount: '₹ 10,725', periodicity: 'Annual', totalHead: '₹ 10,725' },
          { particulars: 'Annual Fee', amount: '₹ 39,000', periodicity: 'Annual', totalHead: '₹ 39,000' },
          { particulars: 'Term Fee', amount: '₹ 8,250', periodicity: 'Annual', totalHead: '₹ 8,250' },
          { particulars: 'Exam Fee', amount: '₹ 500', periodicity: 'Annual', totalHead: '₹ 500' },
          { particulars: 'Library Fee', amount: '₹ 500', periodicity: 'Annual', totalHead: '₹ 500' },
          { particulars: 'Phy. Edu Fee', amount: '₹ 1,500', periodicity: 'Annual', totalHead: '₹ 1,500' },
        ],
      },
      {
        durationTotal: '₹ 9,425 / Month',
        rows: [
          { particulars: 'Tuition Fee', amount: '₹ 8,250', periodicity: 'Monthly', totalHead: '₹ 99,000' },
          { particulars: 'Activity Fee', amount: '₹ 800', periodicity: 'Monthly', totalHead: '₹ 9,600' },
          { particulars: 'Computer Fee', amount: '₹ 375', periodicity: 'Monthly', totalHead: '₹ 4,500' },
        ],
      },
    ],
  },
  {
    id: 'xi-xii',
    tabLabel: 'Class XI - XII',
    classLabel: 'Class : XI - XII',
    grandTotal: '1,74,300',
    groups: [
      {
        durationTotal: '₹ 725 / One time',
        rows: [
          { particulars: 'Registration Fee', amount: '₹ 25', periodicity: 'One Time', totalHead: '₹ 25' },
          { particulars: 'Admission Fee', amount: '₹ 200', periodicity: 'One Time', totalHead: '₹ 200' },
          { particulars: 'Caution Fee (Refundable)', amount: '₹ 500', periodicity: 'One Time', totalHead: '₹ 500' },
        ],
      },
      {
        durationTotal: '₹ 60,475 / Annual',
        rows: [
          { particulars: 'Development Fee', amount: '₹ 10,725', periodicity: 'Annual', totalHead: '₹ 10,725' },
          { particulars: 'Annual Fee', amount: '₹ 39,000', periodicity: 'Annual', totalHead: '₹ 39,000' },
          { particulars: 'Term Fee', amount: '₹ 8,250', periodicity: 'Annual', totalHead: '₹ 8,250' },
          { particulars: 'Exam Fee', amount: '₹ 500', periodicity: 'Annual', totalHead: '₹ 500' },
          { particulars: 'Library Fee', amount: '₹ 500', periodicity: 'Annual', totalHead: '₹ 500' },
          { particulars: 'Phy. Edu Fee', amount: '₹ 1,500', periodicity: 'Annual', totalHead: '₹ 1,500' },
        ],
      },
      {
        durationTotal: '₹ 9,425 / Month',
        rows: [
          { particulars: 'Tuition Fee', amount: '₹ 8,250', periodicity: 'Monthly', totalHead: '₹ 99,000' },
          { particulars: 'Activity Fee', amount: '₹ 800', periodicity: 'Monthly', totalHead: '₹ 9,600' },
          { particulars: 'Computer Fee', amount: '₹ 375', periodicity: 'Monthly', totalHead: '₹ 4,500' },
        ],
      },
      {
        durationTotal: 'Extra per subject',
        rows: [
          { particulars: 'Lab Fee (Per Sub)', amount: '₹ 275', periodicity: 'Monthly', totalHead: '—' },
        ],
      },
    ],
  },
];

const FeeStructure = () => {
  return (
    <main className="fee-structure-page">
      <PageBanner title="Fee Structure" image="./new images/School/AHWS.png" />

      <section className="fee-section" id="academic-session">
        <div className="container">
          <div className="fee-header-info">
            <h2 className="section-title">Academic Session 2027-28</h2>
            <div className="divider-line" />
            <p className="fee-subtitle">ACADEMIC HEIGHTS WORLD SCHOOL</p>
            <p className="fee-subtitle-small">SD-QD Block, Pitampura Delhi - 110034</p>
          </div>

          <div className="fee-class-nav" aria-label="Jump to class fee structure">
            {FEE_STRUCTURES.map((structure) => (
              <a key={structure.id} href={`#${structure.id}`} className="fee-class-pill">
                {structure.tabLabel}
              </a>
            ))}
          </div>

          <div className="fee-tables-stack">
            {FEE_STRUCTURES.map((structure) => (
              <div className="fee-class-block" key={structure.id} id={structure.id}>
                <h3 className="fee-class-title">{structure.classLabel}</h3>
                <div className="table-responsive">
                  <table className="fee-table pdf-style-table">
                    <thead>
                      <tr>
                        <th>Particulars</th>
                        <th>Amount (₹)</th>
                        <th>Periodicity</th>
                        <th>Total Head (₹)</th>
                        <th>Total as per duration (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {structure.groups.map((group) =>
                        group.rows.map((row, rowIdx) => (
                          <tr key={`${structure.id}-${row.particulars}`}>
                            <td className="fee-label">{row.particulars}</td>
                            <td className="fee-amount">{row.amount}</td>
                            <td className="fee-frequency">{row.periodicity}</td>
                            <td className="fee-amount">{row.totalHead}</td>
                            {rowIdx === 0 && (
                              <td className="fee-duration-total" rowSpan={group.rows.length}>
                                {group.durationTotal}
                              </td>
                            )}
                          </tr>
                        ))
                      )}
                      <tr className="fee-total-row">
                        <td colSpan="3" className="fee-total-label">Total</td>
                        <td className="fee-total-amount">₹ {structure.grandTotal}</td>
                        <td />
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          <div className="fee-actions">
            <Link to="/admission" className="btn btn-primary">Apply Now</Link>
            <a href="https://ah5000.skeducations.com/" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Pay via 360° App</a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FeeStructure;
