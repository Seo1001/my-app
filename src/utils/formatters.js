export const formatWon = (value) =>
  `${Math.abs(value).toLocaleString('ko-KR')}원`;

export const formatDate = (date) =>
  new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(date));
