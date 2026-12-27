// الأولاد والمواد والدروس. lesson ids = files in lessons/<id>.js
window.CONFIG = {
  // رابط استقبال التقارير (Google Apps Script) — يتحط بعد موافقة الأب. فاضي = التقرير يتحفظ على الشاشة بس.
  REPORT_URL: '',
  PIN: '1448', // رقم صفحة تقرير الأب
};
window.KIDS = [
  {
    id: 'omar', name: 'عمر', grade: 'الصف الخامس الابتدائي', color: '#2F80ED',
    subjects: [
      { id: 'm5', name: 'الرياضيات', icon: '➗', exam: '2027-01-03', units: [
        { name: 'الفصل ١: القيمة المنزلية', lessons: ['m5-1-1'] },
      ] },
      { id: 's5', name: 'العلوم', icon: '🔬', only: true, exam: '2026-12-31', units: [] } /* only = just the teacher's questions (finals/s5.js); exam = school timetable 12-27 */,
      { id: 'a5', name: 'لغتي الجميلة', icon: '📖', exam: '2027-01-04', units: [] },
      { id: 'so5', name: 'الدراسات الاجتماعية', icon: '🌍', units: [] },
      { id: 'e5', name: 'English', icon: '🔤', only: true, exam: '2027-01-05', units: [] },
      { id: 'i5', name: 'الدراسات الإسلامية', icon: '🕌', units: [] },
      { id: 'd5', name: 'المهارات الرقمية', icon: '💻', units: [] },
    ],
  },
  {
    id: 'abdo', name: 'عبد الرحمن', grade: 'الصف الأول المتوسط', color: '#27AE60',
    subjects: [
      { id: 'm7', name: 'الرياضيات', icon: '➗', units: [] },
      { id: 's7', name: 'العلوم', icon: '🔬', units: [] },
      { id: 'a7', name: 'لغتي الخالدة', icon: '📖', units: [] },
      { id: 'i7', name: 'الدراسات الإسلامية', icon: '🕌', units: [] },
      { id: 'so7', name: 'الدراسات الاجتماعية', icon: '🌍', units: [] },
      { id: 'd7', name: 'المهارات الرقمية', icon: '💻', units: [] },
      { id: 'e7', name: 'English', icon: '🔤', units: [] },
    ],
  },
  // 12-05: Mariam = lessons in the platform (TV remote). Lessons mr-NN made by tools/gen-mariam.cjs from the Qiraa content
  // (every question is a voiced ask step; L.kids). The old touch app stays in mariam/ but is not linked.
  {
    id: 'mariam', name: 'مريم', grade: 'بستان الحروف', color: '#E91E8C', icon: '🌷', girl: true,
    subjects: [
      { id: 'mr', name: 'الحروف', icon: '🔤', noTests: true, units: [] }, // units = units/mr.js
    ],
  },
].filter((k) => k.id !== 'mariam'); // 12-22 owner: hide Mariam for now (files stay) → remove this filter to bring her back
