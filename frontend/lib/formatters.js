// Date & Time formatters for Shri Manas Peeth
// Handles ISO strings, SQL dates, timestamps cleanly in Hindi and English

const MONTHS_HI = [
  'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितम्बर', 'अक्टूबर', 'नवम्बर', 'दिसम्बर'
];

const MONTHS_EN = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

export function formatDate(dateInput, lang = 'hi') {
  if (!dateInput) return '';
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return String(dateInput);

  const day = d.getDate();
  const year = d.getFullYear();

  if (lang === 'hi') {
    return `${day} ${MONTHS_HI[d.getMonth()]} ${year}`;
  }
  return `${day} ${MONTHS_EN[d.getMonth()]} ${year}`;
}

export function formatDateRange(startInput, endInput, lang = 'hi') {
  if (!startInput && !endInput) return '';
  if (!endInput) return formatDate(startInput, lang);
  if (!startInput) return formatDate(endInput, lang);

  const d1 = new Date(startInput);
  const d2 = new Date(endInput);

  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
    return `${formatDate(startInput, lang)} - ${formatDate(endInput, lang)}`;
  }

  const day1 = d1.getDate();
  const day2 = d2.getDate();
  const m1 = d1.getMonth();
  const m2 = d2.getMonth();
  const y1 = d1.getFullYear();
  const y2 = d2.getFullYear();

  // Same month & year
  if (m1 === m2 && y1 === y2) {
    if (day1 === day2) {
      return formatDate(startInput, lang);
    }
    if (lang === 'hi') {
      return `${day1} से ${day2} ${MONTHS_HI[m1]} ${y1}`;
    }
    return `${day1} to ${day2} ${MONTHS_EN[m1]} ${y1}`;
  }

  // Same year, different month
  if (y1 === y2) {
    if (lang === 'hi') {
      return `${day1} ${MONTHS_HI[m1]} से ${day2} ${MONTHS_HI[m2]} ${y1}`;
    }
    return `${day1} ${MONTHS_EN[m1]} to ${day2} ${MONTHS_EN[m2]} ${y1}`;
  }

  // Different year
  if (lang === 'hi') {
    return `${formatDate(startInput, 'hi')} से ${formatDate(endInput, 'hi')}`;
  }
  return `${formatDate(startInput, 'en')} to ${formatDate(endInput, 'en')}`;
}

export function formatDateTime(dateInput, lang = 'hi') {
  if (!dateInput) return '';
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return String(dateInput);

  const dateFormatted = formatDate(dateInput, lang);
  let hours = d.getHours();
  const minutes = d.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;

  return `${dateFormatted}, ${hours}:${minutes} ${ampm}`;
}

export function formatAdminDate(dateInput) {
  if (!dateInput) return '-';
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return String(dateInput);

  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
}

export function formatAdminDateTime(dateInput) {
  if (!dateInput) return '-';
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return String(dateInput);

  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  let hours = d.getHours();
  const minutes = d.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = (hours % 12 || 12).toString().padStart(2, '0');

  return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
}
