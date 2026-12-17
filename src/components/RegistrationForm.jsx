import { useState, useEffect } from 'react';
import { CLASS_OPTIONS } from '../constants/classes';

function getRegistrationUrls() {
  const origin = window.location.origin;
  const isAhwsOrigin = /^https:\/\/(www\.)?ahws\.edu\.in$/i.test(origin);
  const baseOrigin = isAhwsOrigin ? origin : 'https://ahws.edu.in';
  return {
    isAhwsOrigin,
    pageUrl: `${baseOrigin}/old/ahwsedu-registation-copy.php`,
    submitUrl: `${baseOrigin}/old/ahwsedu_registation_form_submit.php`,
    pdfBaseUrl: `${baseOrigin}/old/pdfs`,
  };
}
const PAYMENT_QR_URL = 'https://ahws.edu.in/old/uploads/scanner_ahws.png';
const MAX_IMAGE_BYTES = 1 * 1024 * 1024;

const REQUIRED_TEXT_FIELDS = [
  'reg_class',
  'student_name',
  'mother_tongue',
  'admission_class',
  'previous_class',
  'previous_school',
  'father_name',
  'father_email',
  'father_mobile',
  'father_occupation',
  'father_designation',
  'father_office_tel',
  'father_office_address',
  'father_residential_address',
  'mother_name',
  'mother_email',
  'mother_mobile',
  'mother_occupation',
  'mother_designation',
  'mother_office_tel',
  'mother_office_address',
  'mother_residential_address',
  'special_needs',
  'parent_name_undertaking',
  'student_name_undertaking',
];

const REQUIRED_RADIO_FIELDS = [
  'gender',
  'category',
  'minority',
  'transport',
  'only_child',
  'sibling',
  'alumni_father',
  'alumni_mother',
];

const ADMISSION_DOCUMENTS = [
  '1. Birth Certificate of Student',
  '2. Aadhaar Card of Student',
  '3. Aadhaar Card of Father',
  '4. Aadhaar Card of Mother',
  '5. Passport size Photographs',
  '6. Proof of residence',
  '7. Caste Certificate',
  '8. Medical Certificate',
];

function getTodayFormatted() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

function isValidCalendarDate(d, m, y) {
  const day = parseInt(d, 10);
  const month = parseInt(m, 10);
  const year = parseInt(y, 10);
  if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) return false;
  if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > new Date().getFullYear() + 1) {
    return false;
  }
  const parsed = new Date(year, month - 1, day);
  return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day;
}

function calculateAgeAsOfRef(d, m, y) {
  if (!d || !m || !y || !isValidCalendarDate(d, m, y)) {
    return { years: '', months: '', days: '' };
  }
  const dob = new Date(parseInt(y, 10), parseInt(m, 10) - 1, parseInt(d, 10));
  const refDate = new Date(2027, 2, 31); // 31.03.2027
  let years = refDate.getFullYear() - dob.getFullYear();
  let months = refDate.getMonth() - dob.getMonth();
  let days = refDate.getDate() - dob.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(refDate.getFullYear(), refDate.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (years < 0) {
    return { years: '', months: '', days: '' };
  }

  return {
    years: String(years),
    months: months < 10 && months >= 0 ? `0${months}` : String(months),
    days: days < 10 && days >= 0 ? `0${days}` : String(days),
  };
}

function validateImageFile(file) {
  if (!file) return 'Required';
  if (!file.type.startsWith('image/')) return 'Please upload a valid image file';
  if (file.size > MAX_IMAGE_BYTES) return `${file.name} size must be less than 1 MB`;
  return '';
}

function createInitialForm() {
  return {
    date: getTodayFormatted(),
    reg_number: '',
    reg_class: '',
    student_name: '',
    dob_date: '',
    dob_month: '',
    dob_year: '',
    age_years: '',
    age_months: '',
    age_days: '',
    gender: '',
    category: '',
    minority: '',
    minority_text: '',
    mother_tongue: '',
    admission_class: '',
    previous_class: '',
    previous_school: '',
    father_name: '',
    father_email: '',
    father_occupation: '',
    father_designation: '',
    father_office_tel: '',
    father_mobile: '',
    father_office_address: '',
    father_residential_address: '',
    mother_name: '',
    mother_email: '',
    mother_occupation: '',
    mother_designation: '',
    mother_office_tel: '',
    mother_mobile: '',
    mother_office_address: '',
    mother_residential_address: '',
    transport: '',
    special_needs: '',
    only_child: '',
    sibling: '',
    sibling_name: '',
    sibling_class: '',
    sibling_section: '',
    alumni_father: '',
    alumni_mother: '',
    parent_name_undertaking: '',
    student_name_undertaking: '',
  };
}

export default function RegistrationForm() {
  const [form, setForm] = useState(createInitialForm);
  const [files, setFiles] = useState({
    student_photo: null,
    signature_mother: null,
    signature_father: null,
    payment_screenshot: null,
  });
  const [photoPreview, setPhotoPreview] = useState('');
  const [errors, setErrors] = useState({});
  const [bannerMsg, setBannerMsg] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    const { isAhwsOrigin, pageUrl } = getRegistrationUrls();
    if (!isAhwsOrigin) return undefined;
    let cancelled = false;
    fetch(pageUrl)
      .then((res) => res.text())
      .then((html) => {
        if (cancelled) return;
        const match = html.match(/id="reg_number"[^>]*value="([^"]+)"/);
        if (match?.[1]) {
          setForm((prev) => ({ ...prev, reg_number: match[1] }));
        }
      })
      .catch(() => {
        // Fallback when registration number cannot be prefetched
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const closePaymentModal = () => {
    setShowPaymentModal(false);
    setFiles((prev) => ({ ...prev, payment_screenshot: null }));
    setErrors((prev) => {
      if (!prev.payment_screenshot) return prev;
      const copy = { ...prev };
      delete copy.payment_screenshot;
      return copy;
    });
  };

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape' && showPaymentModal && !submitting) {
        closePaymentModal();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [showPaymentModal, submitting]);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === 'dob_date' || name === 'dob_month') {
      nextValue = value.replace(/\D/g, '').slice(0, 2);
    } else if (name === 'dob_year') {
      nextValue = value.replace(/\D/g, '').slice(0, 4);
    } else if (name === 'father_mobile' || name === 'mother_mobile') {
      nextValue = value.replace(/\D/g, '').slice(0, 10);
    } else if (name === 'student_name') {
      nextValue = value.toUpperCase();
    }

    setForm((prev) => {
      const updated = { ...prev, [name]: nextValue };
      if (name === 'reg_class' && !prev.admission_class) {
        updated.admission_class = nextValue;
      }
      if (name === 'minority' && nextValue !== 'Yes') {
        updated.minority_text = '';
      }
      if (name === 'dob_date' || name === 'dob_month' || name === 'dob_year') {
        const age = calculateAgeAsOfRef(updated.dob_date, updated.dob_month, updated.dob_year);
        updated.age_years = age.years;
        updated.age_months = age.months;
        updated.age_days = age.days;
      }
      return updated;
    });

    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleDobBlur = (field) => {
    setForm((prev) => {
      const val = prev[field];
      if (val && val.length === 1 && val !== '0') {
        const padded = `0${val}`;
        const updated = { ...prev, [field]: padded };
        const age = calculateAgeAsOfRef(updated.dob_date, updated.dob_month, updated.dob_year);
        return { ...updated, age_years: age.years, age_months: age.months, age_days: age.days };
      }
      return prev;
    });
  };

  const handleFileChange = (e) => {
    const { name } = e.target;
    const file = e.target.files?.[0] || null;
    if (!file) {
      setFiles((prev) => ({ ...prev, [name]: null }));
      if (name === 'student_photo') setPhotoPreview('');
      return;
    }

    const fileError = validateImageFile(file);
    if (fileError) {
      e.target.value = '';
      setFiles((prev) => ({ ...prev, [name]: null }));
      if (name === 'student_photo') setPhotoPreview('');
      setErrors((prev) => ({ ...prev, [name]: fileError }));
      return;
    }

    setFiles((prev) => ({ ...prev, [name]: file }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });

    if (name === 'student_photo') {
      const reader = new window.FileReader();
      reader.onload = (ev) => setPhotoPreview(String(ev.target?.result || ''));
      reader.readAsDataURL(file);
    }
  };

  const validateMainForm = () => {
    const nextErrors = {};
    const nameRegex = /^[a-zA-Z.\s]{2,50}$/;
    const mobileRegex = /^[6-9]\d{9}$/;

    REQUIRED_TEXT_FIELDS.forEach((field) => {
      const val = (form[field] || '').trim();
      if (!val) {
        nextErrors[field] = 'Required';
      } else if (field.includes('name') && !nameRegex.test(val)) {
        nextErrors[field] = 'Please enter a valid name (letters only)';
      }
    });

    if (!isValidCalendarDate(form.dob_date, form.dob_month, form.dob_year) || form.age_years === '') {
      nextErrors.dob_date = 'Valid Date of Birth (on or before 31.03.2027) required';
    }

    REQUIRED_RADIO_FIELDS.forEach((field) => {
      if (!form[field]) nextErrors[field] = 'Required';
    });

    if (form.minority === 'Yes' && !form.minority_text.trim()) {
      nextErrors.minority_text = 'Please specify minority';
    }

    if (form.father_mobile && !mobileRegex.test(form.father_mobile)) {
      nextErrors.father_mobile = 'Enter a valid 10-digit Indian mobile number';
    }
    if (form.mother_mobile && !mobileRegex.test(form.mother_mobile)) {
      nextErrors.mother_mobile = 'Enter a valid 10-digit Indian mobile number';
    }

    ['student_photo', 'signature_mother', 'signature_father'].forEach((fileField) => {
      const err = validateImageFile(files[fileField]);
      if (err) nextErrors[fileField] = err;
    });

    setErrors(nextErrors);

    const errorKeys = Object.keys(nextErrors);
    if (errorKeys.length > 0) {
      setBannerMsg({
        type: 'error',
        text: `Please correct the ${errorKeys.length} highlighted field(s) below before proceeding to payment.`,
      });
      const firstKey = errorKeys[0];
      const target =
        document.getElementById(`reg-${firstKey}`) ||
        document.querySelector(`[name="${firstKey}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return false;
    }

    setBannerMsg(null);
    return true;
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (validateMainForm()) {
      setShowPaymentModal(true);
    }
  };

  const handleSubmitWithPayment = async () => {
    const paymentErr = validateImageFile(files.payment_screenshot);
    if (paymentErr) {
      setErrors((prev) => ({ ...prev, payment_screenshot: paymentErr }));
      return;
    }

    setSubmitting(true);
    setBannerMsg(null);

    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      fd.append(key, value ?? '');
    });
    fd.append('student_photo', files.student_photo);
    fd.append('signature_mother', files.signature_mother);
    fd.append('signature_father', files.signature_father);
    fd.append('payment_screenshot', files.payment_screenshot);

    const { isAhwsOrigin, submitUrl, pdfBaseUrl } = getRegistrationUrls();

    try {
      if (isAhwsOrigin) {
        const res = await fetch(submitUrl, {
          method: 'POST',
          body: fd,
        });
        const data = await res.json();
        if (data.success) {
          setShowPaymentModal(false);
          setSuccessData({
            regNumber: data.reg_number || '',
            pdfUrl: data.reg_number ? `${pdfBaseUrl}/${data.reg_number}.pdf` : '',
          });
          setForm(createInitialForm());
          setFiles({ student_photo: null, signature_mother: null, signature_father: null, payment_screenshot: null });
          setPhotoPreview('');
        } else {
          setErrors((prev) => ({ ...prev, payment_screenshot: data.message || 'Submission failed. Please verify details and try again.' }));
        }
      } else {
        await fetch(submitUrl, {
          method: 'POST',
          mode: 'no-cors',
          body: fd,
        });
        setShowPaymentModal(false);
        setSuccessData({
          regNumber: '',
          pdfUrl: '',
        });
        setForm(createInitialForm());
        setFiles({ student_photo: null, signature_mother: null, signature_father: null, payment_screenshot: null });
        setPhotoPreview('');
      }
    } catch {
      setErrors((prev) => ({
        ...prev,
        payment_screenshot: 'Network error while submitting registration. Please try again or contact +91 8860455000.',
      }));
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div className="admission-form-wrap" id="enquiry-form">
        <span id="registration-form" />
        <h3 className="form-heading">Registration Form</h3>
        <div className="reg-success-card">
          <h4>Registration Successful</h4>
          <p>Dear Parent,</p>
          <p>Thank you for submitting the AHWS Registration Form and payment details.</p>
          {successData.regNumber && (
            <p className="reg-success-number">
              Registration No.: <strong>{successData.regNumber}</strong>
            </p>
          )}
          <p>Please visit the school admission desk with the required original documents for verification.</p>
          <div className="reg-success-actions">
            {successData.pdfUrl && (
              <a
                href={successData.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-ahws submit-btn"
              >
                Download Registration PDF
              </a>
            )}
            <button
              type="button"
              className="reg-secondary-btn"
              onClick={() => setSuccessData(null)}
            >
              Submit Another Registration
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="admission-form-wrap" id="enquiry-form">
        <span id="registration-form" />
        <h3 className="form-heading">Registration Form</h3>

        <div className="reg-school-strip">
          <p className="reg-school-name">ACADEMIC HEIGHTS WORLD SCHOOL</p>
          <p className="reg-school-sub">
            SD-QD Block, Pitampura, Opposite Metro Pillar No: 319, Near TV Tower, New Delhi - 110034
          </p>
          <p className="reg-school-sub">+91 8860455000 | admissions@ahws.edu.in</p>
        </div>

        {bannerMsg && (
          <div className={`reg-banner reg-banner-${bannerMsg.type}`} role="alert">
            {bannerMsg.text}
          </div>
        )}

        <form onSubmit={handleProceedToPayment} className="enq-form" noValidate>
          {/* Date + Photo Row */}
          <div className="reg-top-meta">
            <div className="reg-meta-fields">
              <div className="form-group">
                <label htmlFor="reg-date">Date</label>
                <input
                  id="reg-date"
                  type="text"
                  name="date"
                  value={form.date}
                  readOnly
                  className="form-input reg-readonly"
                />
              </div>
              <div className="form-group">
                <label htmlFor="reg-reg_number">Registration Number</label>
                <input
                  id="reg-reg_number"
                  type="text"
                  name="reg_number"
                  value={form.reg_number}
                  placeholder="Auto-assigned on submit"
                  readOnly
                  className="form-input reg-readonly"
                />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="reg-reg_class">
                  Registration for Class <span className="reg-req">*</span>
                </label>
                <select
                  id="reg-reg_class"
                  name="reg_class"
                  value={form.reg_class}
                  onChange={handleFieldChange}
                  className={`form-input ${errors.reg_class ? 'reg-input-error' : ''}`}
                  required
                >
                  <option value="">Select Class</option>
                  {CLASS_OPTIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.reg_class && <span className="reg-error-msg">{errors.reg_class}</span>}
              </div>
            </div>

            <div className="reg-photo-upload-wrap">
              <label
                htmlFor="reg-student_photo"
                className={`reg-photo-box ${errors.student_photo ? 'reg-input-error' : ''}`}
              >
                {photoPreview ? (
                  <img src={photoPreview} alt="Student preview" className="reg-photo-preview" />
                ) : (
                  <span className="reg-photo-placeholder">
                    Upload Student Photo *
                    <small>(Max 1 MB)</small>
                  </span>
                )}
                <input
                  id="reg-student_photo"
                  type="file"
                  name="student_photo"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="reg-photo-input"
                  required
                />
              </label>
              {errors.student_photo && <span className="reg-error-msg">{errors.student_photo}</span>}
            </div>
          </div>

          {/* Section 1: Student Information */}
          <div className="form-section">
            <h4>1. Student Information</h4>

            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label htmlFor="reg-student_name">
                Name of the Student (BLOCK LETTERS) <span className="reg-req">*</span>
              </label>
              <input
                id="reg-student_name"
                type="text"
                name="student_name"
                value={form.student_name}
                onChange={handleFieldChange}
                placeholder="STUDENT FULL NAME IN BLOCK LETTERS"
                className={`form-input ${errors.student_name ? 'reg-input-error' : ''}`}
                required
              />
              {errors.student_name && <span className="reg-error-msg">{errors.student_name}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-dob_date">
                  Date of Birth (DD / MM / YYYY) <span className="reg-req">*</span>
                </label>
                <div className="reg-triple-row">
                  <input
                    id="reg-dob_date"
                    type="text"
                    name="dob_date"
                    placeholder="DD"
                    value={form.dob_date}
                    onChange={handleFieldChange}
                    onBlur={() => handleDobBlur('dob_date')}
                    maxLength={2}
                    className={`form-input ${errors.dob_date ? 'reg-input-error' : ''}`}
                    required
                  />
                  <input
                    id="reg-dob_month"
                    type="text"
                    name="dob_month"
                    placeholder="MM"
                    value={form.dob_month}
                    onChange={handleFieldChange}
                    onBlur={() => handleDobBlur('dob_month')}
                    maxLength={2}
                    className={`form-input ${errors.dob_date ? 'reg-input-error' : ''}`}
                    required
                  />
                  <input
                    id="reg-dob_year"
                    type="text"
                    name="dob_year"
                    placeholder="YYYY"
                    value={form.dob_year}
                    onChange={handleFieldChange}
                    maxLength={4}
                    className={`form-input ${errors.dob_date ? 'reg-input-error' : ''}`}
                    required
                  />
                </div>
                {errors.dob_date && <span className="reg-error-msg">{errors.dob_date}</span>}
              </div>

              <div className="form-group">
                <label>Age as on 31.03.2027</label>
                <div className="reg-triple-row">
                  <input
                    type="text"
                    name="age_years"
                    value={form.age_years}
                    placeholder="Years"
                    readOnly
                    className="form-input reg-readonly"
                  />
                  <input
                    type="text"
                    name="age_months"
                    value={form.age_months}
                    placeholder="Months"
                    readOnly
                    className="form-input reg-readonly"
                  />
                  <input
                    type="text"
                    name="age_days"
                    value={form.age_days}
                    placeholder="Days"
                    readOnly
                    className="form-input reg-readonly"
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Gender <span className="reg-req">*</span>
                </label>
                <div className="reg-radio-group">
                  {['Male', 'Female'].map((g) => (
                    <label key={g} className="reg-radio-label">
                      <input
                        type="radio"
                        name="gender"
                        value={g}
                        checked={form.gender === g}
                        onChange={handleFieldChange}
                      />
                      <span>{g}</span>
                    </label>
                  ))}
                </div>
                {errors.gender && <span className="reg-error-msg">{errors.gender}</span>}
              </div>

              <div className="form-group">
                <label>
                  Category <span className="reg-req">*</span>
                </label>
                <div className="reg-radio-group">
                  {['General', 'SC', 'ST', 'OBC'].map((cat) => (
                    <label key={cat} className="reg-radio-label">
                      <input
                        type="radio"
                        name="category"
                        value={cat}
                        checked={form.category === cat}
                        onChange={handleFieldChange}
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
                {errors.category && <span className="reg-error-msg">{errors.category}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Minority <span className="reg-req">*</span>
                </label>
                <div className="reg-radio-group">
                  {['Yes', 'No'].map((val) => (
                    <label key={val} className="reg-radio-label">
                      <input
                        type="radio"
                        name="minority"
                        value={val}
                        checked={form.minority === val}
                        onChange={handleFieldChange}
                      />
                      <span>{val}</span>
                    </label>
                  ))}
                </div>
                {form.minority === 'Yes' && (
                  <input
                    id="reg-minority_text"
                    type="text"
                    name="minority_text"
                    value={form.minority_text}
                    onChange={handleFieldChange}
                    placeholder="Please specify minority"
                    className={`form-input ${errors.minority_text ? 'reg-input-error' : ''}`}
                    style={{ marginTop: '10px' }}
                  />
                )}
                {(errors.minority || errors.minority_text) && (
                  <span className="reg-error-msg">{errors.minority || errors.minority_text}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="reg-mother_tongue">
                  Mother Tongue <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-mother_tongue"
                  type="text"
                  name="mother_tongue"
                  value={form.mother_tongue}
                  onChange={handleFieldChange}
                  placeholder="e.g. Hindi / English"
                  className={`form-input ${errors.mother_tongue ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.mother_tongue && <span className="reg-error-msg">{errors.mother_tongue}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-admission_class">
                  Class for which Admission is Sought <span className="reg-req">*</span>
                </label>
                <select
                  id="reg-admission_class"
                  name="admission_class"
                  value={form.admission_class}
                  onChange={handleFieldChange}
                  className={`form-input ${errors.admission_class ? 'reg-input-error' : ''}`}
                  required
                >
                  <option value="">Select Class</option>
                  {CLASS_OPTIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.admission_class && <span className="reg-error-msg">{errors.admission_class}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-previous_class">
                  Previous Class <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-previous_class"
                  type="text"
                  name="previous_class"
                  value={form.previous_class}
                  onChange={handleFieldChange}
                  placeholder="e.g. N/A or Class 2"
                  className={`form-input ${errors.previous_class ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.previous_class && <span className="reg-error-msg">{errors.previous_class}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reg-previous_school">
                Previous School Attended (If any with address) <span className="reg-req">*</span>
              </label>
              <textarea
                id="reg-previous_school"
                name="previous_school"
                value={form.previous_school}
                onChange={handleFieldChange}
                rows={2}
                placeholder="School name & address (or N/A if first admission)"
                className={`form-input ${errors.previous_school ? 'reg-input-error' : ''}`}
                required
              />
              {errors.previous_school && <span className="reg-error-msg">{errors.previous_school}</span>}
            </div>
          </div>

          {/* Section 2: Father's Details */}
          <div className="form-section reg-parent-box">
            <h4>2. Father&apos;s Details</h4>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-father_name">
                  Father&apos;s Name <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-father_name"
                  type="text"
                  name="father_name"
                  value={form.father_name}
                  onChange={handleFieldChange}
                  placeholder="Father's Full Name"
                  className={`form-input ${errors.father_name ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.father_name && <span className="reg-error-msg">{errors.father_name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-father_email">
                  E-mail <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-father_email"
                  type="email"
                  name="father_email"
                  value={form.father_email}
                  onChange={handleFieldChange}
                  placeholder="Father's Email Address"
                  className={`form-input ${errors.father_email ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.father_email && <span className="reg-error-msg">{errors.father_email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-father_occupation">
                  Occupation <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-father_occupation"
                  type="text"
                  name="father_occupation"
                  value={form.father_occupation}
                  onChange={handleFieldChange}
                  placeholder="Occupation"
                  className={`form-input ${errors.father_occupation ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.father_occupation && <span className="reg-error-msg">{errors.father_occupation}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-father_designation">
                  Designation <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-father_designation"
                  type="text"
                  name="father_designation"
                  value={form.father_designation}
                  onChange={handleFieldChange}
                  placeholder="Designation"
                  className={`form-input ${errors.father_designation ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.father_designation && <span className="reg-error-msg">{errors.father_designation}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-father_office_tel">
                  Office Tel No. <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-father_office_tel"
                  type="text"
                  name="father_office_tel"
                  value={form.father_office_tel}
                  onChange={handleFieldChange}
                  placeholder="Office Telephone / N/A"
                  className={`form-input ${errors.father_office_tel ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.father_office_tel && <span className="reg-error-msg">{errors.father_office_tel}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-father_mobile">
                  Mobile No. <span className="reg-req">*</span>
                </label>
                <div className="phone-input-group">
                  <span className="phone-prefix">+91</span>
                  <input
                    id="reg-father_mobile"
                    type="tel"
                    name="father_mobile"
                    value={form.father_mobile}
                    onChange={handleFieldChange}
                    placeholder="10-digit Mobile No."
                    maxLength={10}
                    className={`form-input phone-input ${errors.father_mobile ? 'reg-input-error' : ''}`}
                    required
                  />
                </div>
                {errors.father_mobile && <span className="reg-error-msg">{errors.father_mobile}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-father_office_address">
                  Office Address <span className="reg-req">*</span>
                </label>
                <textarea
                  id="reg-father_office_address"
                  name="father_office_address"
                  value={form.father_office_address}
                  onChange={handleFieldChange}
                  rows={2}
                  placeholder="Office Address"
                  className={`form-input ${errors.father_office_address ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.father_office_address && <span className="reg-error-msg">{errors.father_office_address}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-father_residential_address">
                  Residential Address <span className="reg-req">*</span>
                </label>
                <textarea
                  id="reg-father_residential_address"
                  name="father_residential_address"
                  value={form.father_residential_address}
                  onChange={handleFieldChange}
                  rows={2}
                  placeholder="Residential Address"
                  className={`form-input ${errors.father_residential_address ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.father_residential_address && (
                  <span className="reg-error-msg">{errors.father_residential_address}</span>
                )}
              </div>
            </div>
          </div>

          {/* Section 3: Mother's Details */}
          <div className="form-section reg-parent-box">
            <h4>3. Mother&apos;s Details</h4>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-mother_name">
                  Mother&apos;s Name <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-mother_name"
                  type="text"
                  name="mother_name"
                  value={form.mother_name}
                  onChange={handleFieldChange}
                  placeholder="Mother's Full Name"
                  className={`form-input ${errors.mother_name ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.mother_name && <span className="reg-error-msg">{errors.mother_name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-mother_email">
                  E-mail <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-mother_email"
                  type="email"
                  name="mother_email"
                  value={form.mother_email}
                  onChange={handleFieldChange}
                  placeholder="Mother's Email Address"
                  className={`form-input ${errors.mother_email ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.mother_email && <span className="reg-error-msg">{errors.mother_email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-mother_occupation">
                  Occupation <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-mother_occupation"
                  type="text"
                  name="mother_occupation"
                  value={form.mother_occupation}
                  onChange={handleFieldChange}
                  placeholder="Occupation"
                  className={`form-input ${errors.mother_occupation ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.mother_occupation && <span className="reg-error-msg">{errors.mother_occupation}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-mother_designation">
                  Designation <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-mother_designation"
                  type="text"
                  name="mother_designation"
                  value={form.mother_designation}
                  onChange={handleFieldChange}
                  placeholder="Designation"
                  className={`form-input ${errors.mother_designation ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.mother_designation && <span className="reg-error-msg">{errors.mother_designation}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-mother_office_tel">
                  Office Tel No. <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-mother_office_tel"
                  type="text"
                  name="mother_office_tel"
                  value={form.mother_office_tel}
                  onChange={handleFieldChange}
                  placeholder="Office Telephone / N/A"
                  className={`form-input ${errors.mother_office_tel ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.mother_office_tel && <span className="reg-error-msg">{errors.mother_office_tel}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-mother_mobile">
                  Mobile No. <span className="reg-req">*</span>
                </label>
                <div className="phone-input-group">
                  <span className="phone-prefix">+91</span>
                  <input
                    id="reg-mother_mobile"
                    type="tel"
                    name="mother_mobile"
                    value={form.mother_mobile}
                    onChange={handleFieldChange}
                    placeholder="10-digit Mobile No."
                    maxLength={10}
                    className={`form-input phone-input ${errors.mother_mobile ? 'reg-input-error' : ''}`}
                    required
                  />
                </div>
                {errors.mother_mobile && <span className="reg-error-msg">{errors.mother_mobile}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-mother_office_address">
                  Office Address <span className="reg-req">*</span>
                </label>
                <textarea
                  id="reg-mother_office_address"
                  name="mother_office_address"
                  value={form.mother_office_address}
                  onChange={handleFieldChange}
                  rows={2}
                  placeholder="Office Address"
                  className={`form-input ${errors.mother_office_address ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.mother_office_address && <span className="reg-error-msg">{errors.mother_office_address}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-mother_residential_address">
                  Residential Address <span className="reg-req">*</span>
                </label>
                <textarea
                  id="reg-mother_residential_address"
                  name="mother_residential_address"
                  value={form.mother_residential_address}
                  onChange={handleFieldChange}
                  rows={2}
                  placeholder="Residential Address"
                  className={`form-input ${errors.mother_residential_address ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.mother_residential_address && (
                  <span className="reg-error-msg">{errors.mother_residential_address}</span>
                )}
              </div>
            </div>
          </div>

          {/* Section 4: Transport & Medical Information */}
          <div className="form-section">
            <h4>4. Medical Information &amp; School Details</h4>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Is School Transportation Required? <span className="reg-req">*</span>
                </label>
                <div className="reg-radio-group">
                  {['Yes', 'No'].map((val) => (
                    <label key={val} className="reg-radio-label">
                      <input
                        type="radio"
                        name="transport"
                        value={val}
                        checked={form.transport === val}
                        onChange={handleFieldChange}
                      />
                      <span>{val}</span>
                    </label>
                  ))}
                </div>
                {errors.transport && <span className="reg-error-msg">{errors.transport}</span>}
              </div>

              <div className="form-group">
                <label>
                  Only Child <span className="reg-req">*</span>
                </label>
                <div className="reg-radio-group">
                  {['Yes', 'No'].map((val) => (
                    <label key={val} className="reg-radio-label">
                      <input
                        type="radio"
                        name="only_child"
                        value={val}
                        checked={form.only_child === val}
                        onChange={handleFieldChange}
                      />
                      <span>{val}</span>
                    </label>
                  ))}
                </div>
                {errors.only_child && <span className="reg-error-msg">{errors.only_child}</span>}
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label htmlFor="reg-special_needs">
                Medical Information: Does the Child have any special needs? If yes, give details (or write None){' '}
                <span className="reg-req">*</span>
              </label>
              <textarea
                id="reg-special_needs"
                name="special_needs"
                value={form.special_needs}
                onChange={handleFieldChange}
                rows={2}
                placeholder="Write None / No if not applicable"
                className={`form-input ${errors.special_needs ? 'reg-input-error' : ''}`}
                required
              />
              {errors.special_needs && <span className="reg-error-msg">{errors.special_needs}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Sibling (Real Brother/Sister only) studying in same school <span className="reg-req">*</span>
                </label>
                <div className="reg-radio-group">
                  {['Yes', 'No'].map((val) => (
                    <label key={val} className="reg-radio-label">
                      <input
                        type="radio"
                        name="sibling"
                        value={val}
                        checked={form.sibling === val}
                        onChange={handleFieldChange}
                      />
                      <span>{val}</span>
                    </label>
                  ))}
                </div>
                {errors.sibling && <span className="reg-error-msg">{errors.sibling}</span>}
              </div>

              <div className="form-group">
                <label>
                  School Alumni <span className="reg-req">*</span>
                </label>
                <div className="reg-alumni-pair">
                  <div>
                    <span className="reg-sub-label">(A) Father:</span>
                    <div className="reg-radio-group">
                      {['Yes', 'No'].map((val) => (
                        <label key={val} className="reg-radio-label">
                          <input
                            type="radio"
                            name="alumni_father"
                            value={val}
                            checked={form.alumni_father === val}
                            onChange={handleFieldChange}
                          />
                          <span>{val}</span>
                        </label>
                      ))}
                    </div>
                    {errors.alumni_father && <span className="reg-error-msg">{errors.alumni_father}</span>}
                  </div>
                  <div>
                    <span className="reg-sub-label">(B) Mother:</span>
                    <div className="reg-radio-group">
                      {['Yes', 'No'].map((val) => (
                        <label key={val} className="reg-radio-label">
                          <input
                            type="radio"
                            name="alumni_mother"
                            value={val}
                            checked={form.alumni_mother === val}
                            onChange={handleFieldChange}
                          />
                          <span>{val}</span>
                        </label>
                      ))}
                    </div>
                    {errors.alumni_mother && <span className="reg-error-msg">{errors.alumni_mother}</span>}
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row-3">
              <div className="form-group">
                <label htmlFor="reg-sibling_name">Sibling&apos;s Name (If any)</label>
                <input
                  id="reg-sibling_name"
                  type="text"
                  name="sibling_name"
                  value={form.sibling_name}
                  onChange={handleFieldChange}
                  placeholder="Sibling's Name"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="reg-sibling_class">Sibling Class</label>
                <input
                  id="reg-sibling_class"
                  type="text"
                  name="sibling_class"
                  value={form.sibling_class}
                  onChange={handleFieldChange}
                  placeholder="Class"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="reg-sibling_section">Sibling Section</label>
                <input
                  id="reg-sibling_section"
                  type="text"
                  name="sibling_section"
                  value={form.sibling_section}
                  onChange={handleFieldChange}
                  placeholder="Section"
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Undertaking & Signatures */}
          <div className="form-section">
            <h4>5. Undertaking &amp; Parent Signatures</h4>
            <div className="reg-undertaking-box">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-parent_name_undertaking">
                    Parent / Guardian Name <span className="reg-req">*</span>
                  </label>
                  <input
                    id="reg-parent_name_undertaking"
                    type="text"
                    name="parent_name_undertaking"
                    value={form.parent_name_undertaking}
                    onChange={handleFieldChange}
                    placeholder="Parent Name"
                    className={`form-input ${errors.parent_name_undertaking ? 'reg-input-error' : ''}`}
                    required
                  />
                  {errors.parent_name_undertaking && (
                    <span className="reg-error-msg">{errors.parent_name_undertaking}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="reg-student_name_undertaking">
                    Student Name <span className="reg-req">*</span>
                  </label>
                  <input
                    id="reg-student_name_undertaking"
                    type="text"
                    name="student_name_undertaking"
                    value={form.student_name_undertaking}
                    onChange={handleFieldChange}
                    placeholder="Student Name"
                    className={`form-input ${errors.student_name_undertaking ? 'reg-input-error' : ''}`}
                    required
                  />
                  {errors.student_name_undertaking && (
                    <span className="reg-error-msg">{errors.student_name_undertaking}</span>
                  )}
                </div>
              </div>
              <p className="reg-undertaking-text">
                I hereby declare that the information given above by me is based on facts and authentic records.
                Registration/Admission of my child may be cancelled if any information is found to be false. I shall
                produce the requisite original documents at the time of admission.
              </p>
            </div>

            <div className="form-row" style={{ marginTop: '20px' }}>
              <div className="form-group">
                <label htmlFor="reg-signature_mother">
                  Signature: Mother (Image, Max 1 MB) <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-signature_mother"
                  type="file"
                  name="signature_mother"
                  accept="image/*"
                  onChange={handleFileChange}
                  className={`form-input ${errors.signature_mother ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.signature_mother && <span className="reg-error-msg">{errors.signature_mother}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-signature_father">
                  Signature: Father (Image, Max 1 MB) <span className="reg-req">*</span>
                </label>
                <input
                  id="reg-signature_father"
                  type="file"
                  name="signature_father"
                  accept="image/*"
                  onChange={handleFileChange}
                  className={`form-input ${errors.signature_father ? 'reg-input-error' : ''}`}
                  required
                />
                {errors.signature_father && <span className="reg-error-msg">{errors.signature_father}</span>}
              </div>
            </div>
          </div>

          {/* Documents Required */}
          <div className="reg-docs-required">
            <h4>Documents Required at the Time of Admission</h4>
            <div className="reg-docs-grid">
              {ADMISSION_DOCUMENTS.map((doc) => (
                <div key={doc} className="reg-doc-item">{doc}</div>
              ))}
            </div>
          </div>

          <div className="submit-btn-wrapper">
            <button type="submit" className="btn-primary-ahws submit-btn">
              Proceed to Payment
            </button>
          </div>
        </form>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div
          className="reg-modal-backdrop"
          onClick={() => !submitting && closePaymentModal()}
        >
          <div
            className="reg-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Complete Registration Payment"
          >
            <h3>Complete Payment</h3>
            <p>Please scan the QR code below to pay the registration fee of Rs. 25</p>
            <div className="reg-qr-wrap">
              <img src={PAYMENT_QR_URL} alt="AHWS Registration Fee QR Code" className="reg-qr-img" />
            </div>

            <div className="form-group" style={{ textAlign: 'left', marginTop: '16px' }}>
              <label htmlFor="reg-payment_screenshot">
                Upload Payment Screenshot (Required, Max 1 MB) <span className="reg-req">*</span>
              </label>
              <input
                id="reg-payment_screenshot"
                type="file"
                name="payment_screenshot"
                accept=".jpg,.jpeg,.png,.webp,image/*"
                onChange={handleFileChange}
                className={`form-input ${errors.payment_screenshot ? 'reg-input-error' : ''}`}
                required
              />
              <small style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                Please upload screenshot after payment confirmation.
              </small>
              {errors.payment_screenshot && <span className="reg-error-msg">{errors.payment_screenshot}</span>}
            </div>

            <div className="reg-modal-actions">
              <button
                type="button"
                className="btn-primary-ahws submit-btn"
                onClick={handleSubmitWithPayment}
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit Registration with Payment Proof'}
              </button>
              <button
                type="button"
                className="reg-cancel-btn"
                onClick={closePaymentModal}
                disabled={submitting}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
