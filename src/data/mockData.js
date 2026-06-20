export const profile = {
  name: '우형',
  role: '오늘을 정리하는 사람',
  location: 'Seoul',
  mood: '집중 모드',
  bio: '돈, 루틴, 생각을 한 화면에서 가볍게 관리합니다.',
};

export const moneyItems = [
  {
    id: 1,
    type: 'expense',
    label: '점심',
    category: '식비',
    amount: 9800,
    date: '2026-06-21',
  },
  {
    id: 2,
    type: 'income',
    label: '프로젝트 수입',
    category: '수입',
    amount: 320000,
    date: '2026-06-20',
  },
  {
    id: 3,
    type: 'expense',
    label: '커피',
    category: '카페',
    amount: 4800,
    date: '2026-06-19',
  },
  {
    id: 4,
    type: 'expense',
    label: '교통',
    category: '이동',
    amount: 1550,
    date: '2026-06-19',
  },
];

export const routines = [
  { id: 1, time: '07:30', title: '아침 정리', done: true },
  { id: 2, time: '09:00', title: '집중 작업', done: true },
  { id: 3, time: '13:30', title: '가계부 확인', done: false },
  { id: 4, time: '22:00', title: '메모 정리', done: false },
];

export const notes = [
  {
    id: 1,
    title: '이번 주 목표',
    body: '작게 쪼개고 매일 확인하기. 완벽보다 지속.',
  },
  {
    id: 2,
    title: '아이디어',
    body: '위젯에서 오늘 지출, 다음 루틴, 최근 메모를 빠르게 보여주기.',
  },
];

export const widgets = [
  { id: 1, title: '커스텀 위젯', value: '새 항목', tone: 'purple' },
];
