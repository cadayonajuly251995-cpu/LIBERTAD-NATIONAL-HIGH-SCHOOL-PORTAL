// Continue to load the previous portal behavior while replacing only the
// School Calendar interaction with the updated 2026–2027 schedule.
const LEGACY_SCRIPT_URL = 'https://raw.githubusercontent.com/cadayonajuly251995-cpu/LIBERTAD-NATIONAL-HIGH-SCHOOL-PORTAL/652e910713b053249c1328dcbbd3a16eca5d816e/script.js';

const schoolCalendarRows = [
  ['June 2026','1-5','Brigada Eskwela and Enrolment Period',''],
  ['June 2026','4','Proposed District-wide Meeting of Teachers',''],
  ['June 2026','8-11','Opening Block Start of Term 1','4'],
  ['June 2026','8','Conduct of Learners’ and Parents’ Orientation; 1st SPTA and HGPTA Meeting and Election of New Set of Officers, including Clubs, for SY 2026-2027',''],
  ['June 2026','9','Mandatory Learners’ Health Assessment/BERT/Nutritional Status Baseline Data Collection; Rapid Math Assessment and Phil-IRI Pre-test; Screening & Profiling of Learners; Distribution of Textbooks/Learner’s Materials',''],
  ['June 2026','10','Gathering and Collecting of Baseline Reports, Self-Assessment Tool (SAT), and other reports needed for the New School Year',''],
  ['June 2026','11','Conduct of Division-wide Diagnostic Test',''],
  ['June 2026','12','Independence Day (Regular Holiday)',''],
  ['June 2026','15-30','Instructional Block of Term 1','12'],
  ['June 2026','15','First Day of Instructional Block of Term 1; Gathering and Collecting of Data for ARAL Program, including Class Sectioning of ARAL',''],
  ['June 2026','19','School Learning Action Cell (SLAC) on Crafting of Instructional Planning based on the Division Achievement Test Results EOSY 2025-2026',''],
  ['June 2026','22-26','Phil ECD Checklist for BOSY',''],
  ['June 2026','23','DepEd Founding Anniversary: Flag Raising Ceremony and Opening of Activity (Nationwide)',''],
  ['June 2026','24','DepEd’s Founding Anniversary: Anniversary Prayer',''],
  ['June 2026','30','Enrolment of Learners in the LIS',''],
  ['July 2026','—','Nutrition Month',''],
  ['July 2026','3','End of Mandatory Learners’ Health Assessment',''],
  ['July 2026','4','Submission of School Form 2 for the month of June 2026',''],
  ['July 2026','6','Term 1: First Teacher-made Summative Test; Acquaintance Party',''],
  ['July 2026','10','End of Testing Window for BOSY Assessments (RMA and Phil-IRI)',''],
  ['July 2026','13-17','MFAT',''],
  ['July 2026','20-24','National Federation SELG and SSLG Election',''],
  ['July 2026','24','School Learning Action Cell (SLAC)/Faculty Meeting',''],
  ['July 2026','28','Term 1: Second Teacher-made Summative Test',''],
  ['July 2026','29','Annual Fiesta Celebration',''],
  ['July 2026','30','Alumni Homecoming',''],
  ['August 2026','—','Buwan ng Wika',''],
  ['August 2026','3','Opening of Buwan ng Wika; Submission of SF 2 for the month of July 2026',''],
  ['August 2026','14','School Learning Action Cell (SLAC)/Crafting of TOS and Test Questionnaire for Term 1 Examination',''],
  ['August 2026','21','Ninoy Aquino Day (Non-working Holiday)',''],
  ['August 2026','22','End of Academic Quarter 1',''],
  ['August 2026','25','Submission of TOS and Questionnaires for Term 1 Examination',''],
  ['August 2026','28','Term 1: Examination',''],
  ['August 2026','31','National Heroes Day (Regular Holiday)',''],
  ['September 2026','—','Science and Math Month',''],
  ['September 2026','1','Term 1: Examination',''],
  ['September 2026','2-15','End-of-Term 1 Block',''],
  ['September 2026','5','Start of National Teacher’s Month',''],
  ['September 2026','7','Submission of School Form 2 for the month of August 2026',''],
  ['September 2026','2-8','ARAL Program/Remedial Instruction; Computation of Grades',''],
  ['September 2026','6-8','Submission of Grading Sheets, Test Item Analysis and Least Learned Competencies; Accomplishing of School Forms 9 and 10',''],
  ['September 2026','8','School Learning Action Cell (SLAC)/Faculty Meeting',''],
  ['September 2026','9','SPTA Meeting & Distribution of Report Cards',''],
  ['September 2026','10-11','INSET',''],
  ['September 2026','10-15','Wellness Break of Learners (Guided asynchronous learning experiences)/Sports Activities',''],
  ['September 2026','14-15','Wellness Break of Teachers',''],
  ['September 2026','15','End of Term 1',''],
  ['September 2026','16','Instructional Block of Term 2; Start of Testing Window for NCAE (Grade 10 only)',''],
  ['September 2026','21-25','Start of Testing Window for MOSY Assessment (RMA, Phil-IRI)',''],
  ['October 2026','—','Scouting Month',''],
  ['October 2026','5','Culmination of National Teacher’s Month; World Teacher’s Day; Submission of School Form 2 for the month of September 2026',''],
  ['October 2026','5-9','NAT for Grade 10',''],
  ['October 2026','7','Term 2: First Teacher-made Summative Test',''],
  ['October 2026','19-23','End of Testing Window for MOSY Assessment (RMA, Phil-IRI)',''],
  ['October 2026','29','Term 2: Second Teacher-made Summative Test',''],
  ['November 2026','—','Filipino Values Month & National Reading Month',''],
  ['November 2026','1','All Saints Day (Non-working Holiday)',''],
  ['November 2026','2','All Souls Day (Additional Special Non-working Holiday)',''],
  ['November 2026','5','Submission of School Form 2 for the month of October 2026',''],
  ['November 2026','15','PEPT (Luzon & VisMin Clusters)',''],
  ['November 2026','20','School Learning Action Cell (SLAC)/Faculty Meeting',''],
  ['November 2026','27','Araw ng Pagbasa',''],
  ['November 2026','30','Bonifacio Day (Regular Holiday)',''],
  ['December 2026','3-4','Term 2 Examination',''],
  ['December 2026','4','End of Testing Window for NAT Grade 10; Submission of School Form 2 for the month of November 2026',''],
  ['December 2026','7-18','End-of-Term 2 Block',''],
  ['December 2026','7-14','ARAL Program/Remedial Instruction; Computation of Grades',''],
  ['December 2026','8-10','Submission of Grading Sheets, Test Item Analysis and Least Learned Competencies; Accomplishing of School Forms 9 and 10',''],
  ['December 2026','8','Feast of Immaculate Conception (Special Non-working Holiday)',''],
  ['December 2026','14','School Learning Action Cell (SLAC)/Faculty Meeting',''],
  ['December 2026','15','SPTA Meeting & Distribution of Report Cards',''],
  ['December 2026','16','Year-end Activity',''],
  ['December 2026','17-18','INSET; Wellness Break of Learners (Guided asynchronous learning experiences)',''],
  ['December 2026','19','School Christmas Party',''],
  ['December 2026','19-31','Year-end Break',''],
  ['December 2026','24','Christmas Eve (Additional Special Non-working Holiday)',''],
  ['December 2026','25','Christmas Day (Regular Holiday)',''],
  ['December 2026','30','Rizal Day (Regular Holiday)',''],
  ['December 2026','31','Last Day of the Year (Special Non-working Holiday)',''],
  ['January 2027','1','New Year’s Day (Regular Holiday)',''],
  ['January 2027','4','Start of Term 3; Submission of School Form 2 for the month of December 2026',''],
  ['January 2027','15','School Learning Action Cell (SLAC)/Faculty Meeting',''],
  ['January 2027','25','Term 3: First Teacher-made Summative Test',''],
  ['January 2027','30','Start of Early Registration for Incoming Kinder, G1, G7, G11, OSCYA, and Transferees',''],
  ['February 2027','—','Arts Month',''],
  ['February 2027','1-5','Start of Testing Window for EOSY Assessments (RMA, Phil-IRI)',''],
  ['February 2027','5','Submission of School Form 2 for the month of January 2027',''],
  ['February 2027','6','Chinese New Year (Additional Special Non-Working Holiday)',''],
  ['February 2027','12','JS Promenade',''],
  ['February 2027','15','School Learning Action Cell (SLAC)/Faculty Meeting',''],
  ['February 2027','15-19','NAT Grade 12',''],
  ['February 2027','16','Term 3: Second Teacher-made Summative Test',''],
  ['February 2027','26','End of Early Registration for Incoming Kinder, G1, G7, G11, OSCYA, and Transferees',''],
  ['March 2027','—','Women’s Month & Fire Prevention',''],
  ['March 2027','1-5','ELLNA for Grade 3',''],
  ['March 2027','5','Submission of School Form 2 for the month of February 2027',''],
  ['March 2027','8-12','NAT for Grade 6; End of Testing Window for EOSY Assessments (RMA, Phil-IRI)',''],
  ['March 2027','15-16','Term 3: Examination (Moving Up/Graduating Learners)',''],
  ['March 2027','15-19','Phil ECD Checklist EOSY',''],
  ['March 2027','17-23','Computation of Grades, Accomplishment of School Forms, Academic Deliberation (Moving Up/Graduating Learners)',''],
  ['March 2027','22-23','Term 3: Examination (Other Grade Levels)',''],
  ['March 2027','24, 29, 30, 31','End-of-Term 3 Block',''],
  ['March 2027','24','Announcement of Academic Excellence Awardees (Moving Up/Graduation Learners)',''],
  ['March 2027','17-23','Computation of Grades (Other Grade Levels); Accomplishment of School Forms & co-curricular Activities',''],
  ['March 2027','24','Maundy Thursday (Regular Holiday)',''],
  ['March 2027','25','Good Friday (Regular Holiday)',''],
  ['March 2027','26','Black Saturday (Additional Special Non-working Holiday)',''],
  ['April 2027','—','Environmental Awareness Month',''],
  ['April 2027','1-8','End-of-Term Block',''],
  ['April 2027','1','Accomplishment of School Forms & Co/Extra-curricular Activities',''],
  ['April 2027','2 & 5','INSET',''],
  ['April 2027','6-7','EOSY Rites',''],
  ['April 2027','8','PTA Meeting and Distribution of Report Cards; End of Term 3',''],
  ['April 2027','9','Day of Valor (Regular Holiday); Start of 30-day Teachers’ EOSY Break',''],
  ['April 2027','19-23','2027 NSPC',''],
  ['April 2027','26-30','2027 NFOT',''],
  ['May 2027','1','Labor Day (Regular Holiday)',''],
  ['May 2027','3-7','2027 Palarong Pambansa',''],
  ['May 2027','9','End of 30-day Teachers’ EOSY Break',''],
  ['May 2027','10-14','Start of EOSY Intervention Program; Start of Training Window for Teachers, School Heads, and Teaching Related-Personnel',''],
  ['May 2027','17','Start of Oplan Balik Eskwela',''],
  ['June 2027','1-4','End of Training Window for Teachers, School Heads, and Teaching-Related Personnel',''],
  ['June 2027','4','End of Oplan Balik Eskwela',''],
  ['June 2027','7-11','Brigada Eskwela; Enrollment Period','']
];

function initializeUpdatedSchoolCalendar() {
  const calendarLink = document.querySelector('.service-card a[href="#calendar"]');
  if (!calendarLink) return;

  const style = document.createElement('style');
  style.textContent = `
    .updated-school-calendar { width: min(1120px, calc(100% - 24px)); max-width: none; max-height: calc(100vh - 24px); padding: 0; border: 0; border-radius: 14px; color: #17324d; box-shadow: 0 20px 60px rgba(5,28,56,.3); }
    .updated-school-calendar::backdrop { background: rgba(5,28,56,.72); backdrop-filter: blur(3px); }
    .updated-school-calendar__content { max-height: calc(100vh - 24px); overflow: auto; padding: 24px; }
    .updated-school-calendar__heading { position: sticky; top: -24px; z-index: 2; display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin: -24px -24px 18px; padding: 22px 24px; background: #fff; border-bottom: 1px solid #dde8ef; }
    .updated-school-calendar__heading h2 { margin: 0; color: #082a56; font-size: clamp(20px, 3vw, 28px); }
    .updated-school-calendar__heading p { margin: 5px 0 0; color: #647789; }
    .updated-school-calendar__close { flex: 0 0 auto; padding: 9px 14px; border: 0; border-radius: 7px; background: #eaf4fc; color: #082a56; font: inherit; font-weight: 700; cursor: pointer; }
    .updated-school-calendar__table-wrap { overflow-x: auto; }
    .updated-school-calendar table { width: 100%; min-width: 760px; border-collapse: collapse; }
    .updated-school-calendar th { position: sticky; top: 0; z-index: 1; padding: 12px; background: #082a56; color: #fff; text-align: left; }
    .updated-school-calendar td { padding: 11px 12px; border-bottom: 1px solid #dde8ef; vertical-align: top; line-height: 1.45; }
    .updated-school-calendar tbody tr:nth-child(even) { background: #f5f8fb; }
    .updated-school-calendar td:first-child { min-width: 135px; color: #144a86; font-weight: 700; }
    .updated-school-calendar td:nth-child(2) { min-width: 105px; white-space: nowrap; }
    .updated-school-calendar td:last-child { min-width: 100px; text-align: center; }
    @media (max-width: 600px) { .updated-school-calendar__content { padding: 16px; } .updated-school-calendar__heading { top: -16px; margin: -16px -16px 14px; padding: 16px; } }
  `;
  document.head.append(style);

  const dialog = document.createElement('dialog');
  dialog.className = 'updated-school-calendar';
  dialog.setAttribute('aria-labelledby', 'updated-school-calendar-title');

  const content = document.createElement('div');
  content.className = 'updated-school-calendar__content';
  const heading = document.createElement('div');
  heading.className = 'updated-school-calendar__heading';
  const titleBlock = document.createElement('div');
  const title = document.createElement('h2');
  title.id = 'updated-school-calendar-title';
  title.textContent = 'School Calendar 2026–2027';
  const subtitle = document.createElement('p');
  subtitle.textContent = 'School activities and important dates';
  titleBlock.append(title, subtitle);
  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'updated-school-calendar__close';
  closeButton.textContent = 'Close';
  closeButton.addEventListener('click', () => dialog.close());
  heading.append(titleBlock, closeButton);

  const tableWrap = document.createElement('div');
  tableWrap.className = 'updated-school-calendar__table-wrap';
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  ['Month', 'Date', 'Activities', 'No. of Class Days'].forEach(label => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = label;
    headerRow.append(th);
  });
  thead.append(headerRow);
  const tbody = document.createElement('tbody');
  schoolCalendarRows.forEach(row => {
    const tr = document.createElement('tr');
    row.forEach(value => {
      const td = document.createElement('td');
      td.textContent = value;
      tr.append(td);
    });
    tbody.append(tr);
  });
  table.append(thead, tbody);
  tableWrap.append(table);
  content.append(heading, tableWrap);
  dialog.append(content);
  document.body.append(dialog);

  // Capture before the older calendar listener can open the obsolete schedule.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('.service-card a[href="#calendar"]');
    if (!link) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!dialog.open) dialog.showModal();
  }, true);

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

initializeUpdatedSchoolCalendar();

// Restore all previous portal features from the last version before the old
// calendar schedule was added.
fetch(LEGACY_SCRIPT_URL)
  .then(response => {
    if (!response.ok) throw new Error('Could not load the existing portal script.');
    return response.text();
  })
  .then(source => {
    const prefix = "document.addEventListener('DOMContentLoaded', () => {";
    const suffix = '});';
    if (!source.startsWith(prefix) || !source.trimEnd().endsWith(suffix)) {
      throw new Error('The existing portal script has an unexpected format.');
    }
    const body = source.slice(prefix.length, source.trimEnd().length - suffix.length);
    new Function(body)();
  })
  .catch(error => console.error('Existing portal features could not be initialized:', error));
