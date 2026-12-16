const QUICK_ENQUIRY_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLScYtYi7u4514bdjnOAeMogiViWIqFQFkjgtpUoiY8sqtT13XQ/formResponse'

const GOOGLE_FORM_CLASS_MAP = {
  'Balvatika 1': 'Balvatika1',
  'Balvatika 2': 'Balvatika2',
}

/**
 * Submit quick admission enquiry fields to the linked Google Form.
 * Fires with URLSearchParams + keepalive so it completes reliably without blocking WhatsApp popup.
 */
export function submitQuickEnquiryToGoogleForm({ parentName, childName, phone, studentClass }) {
  const params = new window.URLSearchParams()
  params.append('entry.1746095564', parentName)
  params.append('entry.1028556660', childName)
  params.append('entry.185158280', phone)
  params.append('entry.1188368035', GOOGLE_FORM_CLASS_MAP[studentClass] || studentClass)

  return fetch(QUICK_ENQUIRY_FORM_ACTION, {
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
