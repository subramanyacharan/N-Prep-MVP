export const testTabs = [
  { id: 'pyq', label: 'PYQ Test' },
  { id: 'subject', label: 'Subject Test' },
  { id: 'daily', label: 'Daily Test' },
  { id: 'mini', label: 'Mini Test' },
  { id: 'live', label: 'Live Test' },
]

export const liveTests = [
  { id: 'nashta-7', title: 'NASHTA - 7', date: '10', month: 'Jan', meta: '90 Mins · 100 Marks', interested: '4788 interested', badge: 'LIVE', live: true, isFree: true },
  { id: 'chn-norcet', title: 'CHN NORCET 12 Pre Board', date: '17', month: 'Jan', meta: '90 Mins · 100 Marks', interested: '3541 interested', badge: 'In 25 days', isFree: false },
  { id: 'nashta-8', title: 'NASHTA - 8', date: '24', month: 'Jan', meta: '90 Mins · 100 Marks', interested: '3810 interested', badge: 'In 32 days', isFree: false },
  { id: 'peds-norcet', title: 'Pediatrics NORCET 12 Pro Board', date: '31', month: 'Jan', meta: '90 Mins · 100 Marks', interested: '3646 interested', badge: 'In 39 days', isFree: false },
]

export const miniTestCurrent = {
  id: 'mini-22',
  title: 'Mini Test 22 Dec 2026',
  date: '22',
  month: 'Dec',
  meta: '20 MCQs · 20 Mins · 20 Marks',
  live: true,
  isFree: true,
}

export const miniPastTests = [
  { id: 'mini-21', title: 'Mini Test 21 Dec 2026', date: '21', month: 'Dec', meta: '20 MCQs · 20 Mins · 20 Marks', isFree: true },
  { id: 'mini-20', title: 'Mini Test 20 Dec 2026', date: '20', month: 'Dec', meta: '20 MCQs · 20 Mins · 20 Marks', done: true, isFree: true },
  { id: 'mini-19', title: 'Mini Test 19 Dec 2026', date: '19', month: 'Dec', meta: '20 MCQs · 20 Mins · 20 Marks', isFree: false },
  { id: 'mini-18', title: 'Mini Test 18 Dec 2026', date: '18', month: 'Dec', meta: '20 MCQs · 20 Mins · 20 Marks', isFree: false },
  { id: 'mini-17', title: 'Mini Test 17 Dec 2026', date: '17', month: 'Dec', meta: '20 MCQs · 20 Mins · 20 Marks', isFree: false },
  { id: 'mini-16', title: 'Mini Test 16 Dec 2026', date: '16', month: 'Dec', meta: '20 MCQs · 20 Mins · 20 Marks', isFree: false },
]

export const dailyTestCurrent = {
  id: 'mpsc-prelims-live',
  title: 'MPSC Staff Nurse - Prelims',
  date: '22',
  month: 'Dec',
  meta: '100 MCQs · 60 Mins · 100 Marks',
  live: true,
  isFree: true,
}

export const dailyOtherTests = [
  { id: 'mpsc-prelims', title: 'MPSC Staff Nurse - Prelims', isFree: true },
  { id: 'norcet-prelims', title: 'NORCET Prelims', isFree: false },
  { id: 'rmlims', title: 'RMLIMS - Ram Manohar Lohia Institute of Medical Sciences', isFree: false },
  { id: 'mpsc-mains', title: 'MPSC Staff Nurse - Mains', isFree: false },
  { id: 'norcet-mains', title: 'NORCET Mains', isFree: false },
]

export const dailySeriesTests = [
  { id: 'mpsc-22', title: 'MPSC Staff Nurse - Prelims', date: '22', month: 'Dec', meta: '100 MCQs · 60 Mins · 100 Marks', live: true },
  { id: 'mpsc-21', title: 'MPSC Staff Nurse - Prelims', date: '21', month: 'Dec', meta: '100 MCQs · 60 Mins · 100 Marks' },
  { id: 'mpsc-20', title: 'MPSC Staff Nurse - Prelims', date: '20', month: 'Dec', meta: '100 MCQs · 60 Mins · 100 Marks' },
  { id: 'mpsc-19', title: 'MPSC Staff Nurse - Prelims', date: '19', month: 'Dec', meta: '100 MCQs · 60 Mins · 100 Marks' },
  { id: 'mpsc-18', title: 'MPSC Staff Nurse - Prelims', date: '18', month: 'Dec', meta: '100 MCQs · 60 Mins · 100 Marks' },
  { id: 'mpsc-17', title: 'MPSC Staff Nurse - Prelims', date: '17', month: 'Dec', meta: '100 MCQs · 60 Mins · 100 Marks' },
  { id: 'mpsc-16', title: 'MPSC Staff Nurse - Prelims', date: '16', month: 'Dec', meta: '100 MCQs · 60 Mins · 100 Marks' },
  { id: 'mpsc-15', title: 'MPSC Staff Nurse - Prelims', date: '15', month: 'Dec', meta: '100 MCQs · 60 Mins · 100 Marks' },
]

export const subjectYearFilters = [
  { id: 'all', label: 'All (10)' },
  { id: '1st Year', label: '1st Year (5)' },
  { id: '2nd Year', label: '2nd Year (4)' },
  { id: '3rd Year', label: '3rd Year' },
]

export const subjectTests = [
  { id: 'applied-anatomy', name: 'Applied Anatomy', progress: '0/10', year: '1st Year', isFree: true },
  { id: 'applied-physiology', name: 'Applied Physiology', progress: '0/10', year: '1st Year', isFree: true },
  { id: 'applied-sociology', name: 'Applied Sociology', progress: '0/10', year: '1st Year', isFree: false },
  { id: 'applied-psychology', name: 'Applied Psychology', progress: '0/10', year: '1st Year', isFree: false },
  { id: 'pharmacology', name: 'Pharmacology', progress: '0/10', year: '2nd Year', isFree: false },
  { id: 'pathology', name: 'Pathology & Genetics', progress: '0/10', year: '2nd Year', isFree: false },
  { id: 'msn', name: 'Medical & Surgical Nursing', progress: '0/10', year: '3rd Year', isFree: false },
  { id: 'pediatrics', name: 'Child Health Nursing (Pediatrics)', progress: '0/10', year: '3rd Year', isFree: false },
  { id: 'community', name: 'Community Health Nursing', progress: '0/10', year: '3rd Year', isFree: false },
  { id: 'education', name: 'Nursing Education', progress: '0/10', year: '2nd Year', isFree: false },
  { id: 'management', name: 'Nursing Management & Leadership', progress: '0/10', year: '3rd Year', isFree: false },
  { id: 'obg', name: 'Obstetrics & Gynaecology', progress: '0/10', year: '3rd Year', isFree: false },
]

export const pyqTests = [
  { id: 'pyq-mpsc', name: 'MPSC Staff Nurse', meta: 'Vacancies out', progress: '0/9', isFree: true },
  { id: 'pyq-norcet', name: 'NORCET', progress: '0/21', isFree: true },
  { id: 'pyq-osssc', name: 'OSSSC / ODISHA SUB-ORDINATE STAFF SELECTION COMMISSION', progress: '0/2', isFree: false },
  { id: 'pyq-sgpgi', name: 'SGPGI Nursing Officer', progress: '0/3', isFree: false },
  { id: 'pyq-cho', name: 'CHO Exams', progress: '0/28', isFree: false },
  { id: 'pyq-rmlims', name: 'RMLIMS - Ram Manohar Lohia Institute of Medical Sciences', progress: '0/4', isFree: false },
  { id: 'pyq-bhu', name: 'BHU Nursing Officer', progress: '0/3', isFree: false },
  { id: 'pyq-rrb', name: 'RRB Nursing Superintendent', progress: '0/20', isFree: false },
]
