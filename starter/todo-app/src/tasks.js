const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function isRealDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1) return false;
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= daysInMonth[month - 1];
}
function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const cleanTitle = title.trim();
  if ([...cleanTitle].length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (due !== null && !(typeof due === 'string' && isRealDate(due))) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }
  let maxNumber = 0;
  for (const t of list) {
    const match = /^T(\d+)$/.exec(t && t.id);
    if (match && Number(match[1]) > maxNumber) maxNumber = Number(match[1]);
  }
  const task = { id: 'T' + (maxNumber + 1), title: cleanTitle, due: due, done: false };
  return [...list, task];
}
module.exports = { tasks, markDone, addTask };
