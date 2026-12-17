const QUICK_ENQUIRY_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLScYtYi7u4514bdjnOAeMogiViWIqFQFkjgtpUoiY8sqtT13XQ/formResponse'

const SCHEDULE_TOUR_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLSeTolmJY5N7k-SrrLs5GbD1B4tOXft20yzgs2PUcj3yddCRxw/formResponse'

const CAREERS_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLSevt7PPfq78IPts5D3tClZg80xHxwc_o55FSiiLuHJce0IqBQ/formResponse'

const ALUMNI_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLSdDFnMQujxb2lcnBGjM6kHClIq7oUdrTeF_FdYjBPtUwE1__Q/formResponse'

const QUICK_ENQUIRY_CLASS_MAP = {
  'Balvatika 1': 'Balvatika1',
  'Balvatika 2': 'Balvatika2',
}

const SCHEDULE_TOUR_CLASS_MAP = {
  'Balvatika 1': 'Balvatikja 1',
  'Balvatika 2': 'Balvatikja 2',
}

function postToGoogleForm(actionUrl, fields) {
  const params = new window.URLSearchParams()
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, value)
    }
  })

  return fetch(actionUrl, {
    method: 'POST',
    mode: 'no-cors',
    keepalive: true,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    },
    body: params.toString(),
  }).catch(() => {
    // Ignore opaque no-cors network errors
  })
}

/**
 * Submit quick admission enquiry fields to the linked Google Form.
 * Fires with URLSearchParams + keepalive so it completes reliably without blocking WhatsApp popup.
 */
export function submitQuickEnquiryToGoogleForm({ parentName, childName, phone, studentClass }) {
  return postToGoogleForm(QUICK_ENQUIRY_FORM_ACTION, {
    'entry.1746095564': parentName,
    'entry.1028556660': childName,
    'entry.185158280': phone,
    'entry.1188368035': QUICK_ENQUIRY_CLASS_MAP[studentClass] || studentClass,
  })
}

/**
 * Submit Schedule Your Tour fields to the linked Google Form.
 */
export function submitScheduleTourToGoogleForm({ parentName, childName, phone, childGrade, visitDate }) {
  const [year, month, day] = (visitDate || '').split('-')
  return postToGoogleForm(SCHEDULE_TOUR_FORM_ACTION, {
    'entry.1140626624': parentName,
    'entry.622707565': childName,
    'entry.603687389': phone,
    'entry.695143273': SCHEDULE_TOUR_CLASS_MAP[childGrade] || childGrade,
    'entry.1414888531_year': year,
    'entry.1414888531_month': month ? String(Number(month)) : '',
    'entry.1414888531_day': day ? String(Number(day)) : '',
  })
}

/**
 * Submit Careers application fields to the linked Google Form.
 * Provides safe fallback strings for Cover letter and Resume Link because both
 * fields are marked required in the target Google Form.
 */
export function submitCareerApplicationToGoogleForm({
  fullName,
  email,
  phone,
  position,
  coverLetter,
  resumeLink,
}) {
  return postToGoogleForm(CAREERS_FORM_ACTION, {
    'entry.104352151': fullName,
    'entry.1488686513': email,
    'entry.542028780': phone,
    'entry.1304400685': position,
    'entry.1490396228': (coverLetter || '').trim() || 'N/A',
    'entry.775873907': (resumeLink || '').trim() || 'Not Provided',
  })
}

/**
 * Submit Alumni Network registration fields to the linked Google Form.
 */
export function submitAlumniToGoogleForm({
  fullName,
  contactNumber,
  email,
  passingYear,
  occupation,
  currentAddress,
}) {
  return postToGoogleForm(ALUMNI_FORM_ACTION, {
    'entry.429796437': fullName,
    'entry.1983886470': contactNumber,
    'entry.955159003': email,
    'entry.1298073297': passingYear,
    'entry.939207408': occupation,
    'entry.44487655': currentAddress,
  })
}
