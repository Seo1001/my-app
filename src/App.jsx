import { useMemo, useState } from 'react';
import AppHeader from './components/Layout/AppHeader.jsx';
import MobileShell from './components/Layout/MobileShell.jsx';
import BottomNavigation from './components/Navigation/BottomNavigation.jsx';
import BudgetScreen from './components/Budget/BudgetScreen.jsx';
import MemoScreen from './components/Memo/MemoScreen.jsx';
import ProfileScreen from './components/Profile/ProfileScreen.jsx';
import RoutineScreen from './components/Routine/RoutineScreen.jsx';
import usePersistentState from './hooks/usePersistentState.js';
import {
  moneyItems,
  notes as defaultNotes,
  profile,
  routines as defaultRoutines,
  widgets as defaultWidgets,
} from './data/mockData.js';
import { formatWon } from './utils/formatters.js';

const screenMeta = {
  profile: {
    title: '멀어',
    subtitle: '나를 기준으로 돈, 시간, 생각을 정리해요.',
  },
  budget: {
    title: '가계부',
    subtitle: '직접 입력한 수입과 지출을 확인해요.',
  },
  routine: {
    title: '루틴',
    subtitle: '시간표처럼 하루의 흐름을 관리해요.',
  },
  memo: {
    title: '메모장',
    subtitle: '짧은 생각도 바로 붙잡아두세요.',
  },
};

function App() {
  const [activeTab, setActiveTab] = useState('profile');
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [transactions, setTransactions] = usePersistentState(
    'meoreo-transactions',
    moneyItems,
  );
  const [routines, setRoutines] = usePersistentState(
    'meoreo-routines',
    defaultRoutines,
  );
  const [notes, setNotes] = usePersistentState('meoreo-notes', defaultNotes);
  const [customWidgets, setCustomWidgets] = usePersistentState(
    'meoreo-custom-widgets',
    defaultWidgets,
  );

  const currentMeta = screenMeta[activeTab];

  const summary = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    return transactions.reduce(
      (acc, item) => {
        const itemDate = new Date(item.date);
        const isCurrentMonth =
          itemDate.getFullYear() === currentYear &&
          itemDate.getMonth() === currentMonth;

        if (item.type === 'income') {
          acc.balance += item.amount;
        } else {
          acc.balance -= item.amount;
          if (isCurrentMonth) acc.monthlyExpense += item.amount;
        }

        return acc;
      },
      { balance: 0, monthlyExpense: 0 },
    );
  }, [transactions]);

  const widgets = useMemo(() => {
    const doneCount = routines.filter((routine) => routine.done).length;

    return [
      {
        id: 'balance',
        title: '총 잔액',
        value: formatWon(summary.balance),
        tone: 'purple',
      },
      {
        id: 'month-expense',
        title: '이번 달 사용',
        value: formatWon(summary.monthlyExpense),
        tone: 'blue',
      },
      {
        id: 'routine-progress',
        title: '완료 루틴',
        value: `${doneCount} / ${routines.length}`,
        tone: 'black',
      },
      ...customWidgets,
    ];
  }, [customWidgets, routines, summary.balance, summary.monthlyExpense]);

  const nextWidgetNumber = useMemo(
    () => customWidgets.length + 1,
    [customWidgets.length],
  );

  const handleCreateWidget = () => {
    // 헤더의 + 버튼으로 사용자가 직접 지울 수 있는 커스텀 위젯을 만듭니다.
    setCustomWidgets((prevWidgets) => [
      ...prevWidgets,
      {
        id: Date.now(),
        title: `커스텀 위젯 ${nextWidgetNumber}`,
        value: '새로 생성됨',
        tone: nextWidgetNumber % 2 === 0 ? 'blue' : 'purple',
        removable: true,
      },
    ]);
    setActiveTab('profile');
  };

  const handleRemoveWidget = (widgetId) => {
    setCustomWidgets((prevWidgets) =>
      prevWidgets.filter((widget) => widget.id !== widgetId),
    );
  };

  const handleAddTransaction = (transaction) => {
    setTransactions((prevTransactions) => [transaction, ...prevTransactions]);
  };

  const handleDeleteTransaction = (transactionId) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== transactionId),
    );
  };

  const handleAddRoutine = (routine) => {
    setRoutines((prevRoutines) => [...prevRoutines, routine]);
  };

  const handleDeleteRoutine = (routineId) => {
    setRoutines((prevRoutines) =>
      prevRoutines.filter((routine) => routine.id !== routineId),
    );
  };

  const handleToggleRoutine = (routineId) => {
    setRoutines((prevRoutines) =>
      prevRoutines.map((routine) =>
        routine.id === routineId
          ? { ...routine, done: !routine.done }
          : routine,
      ),
    );
  };

  const handleAddNote = (note) => {
    setNotes((prevNotes) => [note, ...prevNotes]);
  };

  const handleUpdateNote = (noteId, nextNote) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === noteId ? { ...note, ...nextNote } : note,
      ),
    );
  };

  const handleDeleteNote = (noteId) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId));
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setNotificationOpen(false);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'budget':
        return (
          <BudgetScreen
            items={transactions}
            onAddItem={handleAddTransaction}
            onDeleteItem={handleDeleteTransaction}
          />
        );
      case 'routine':
        return (
          <RoutineScreen
            routines={routines}
            onAddRoutine={handleAddRoutine}
            onDeleteRoutine={handleDeleteRoutine}
            onToggleRoutine={handleToggleRoutine}
          />
        );
      case 'memo':
        return (
          <MemoScreen
            notes={notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onUpdateNote={handleUpdateNote}
          />
        );
      case 'profile':
      default:
        return (
          <ProfileScreen
            profile={profile}
            widgets={widgets}
            onRemoveWidget={handleRemoveWidget}
          />
        );
    }
  };

  return (
    <MobileShell>
      <AppHeader
        title={currentMeta.title}
        subtitle={currentMeta.subtitle}
        notificationOpen={notificationOpen}
        onCreateWidget={handleCreateWidget}
        onToggleNotification={() => setNotificationOpen((open) => !open)}
      />
      <div className="flex-1 overflow-y-auto px-5 py-5">{renderScreen()}</div>
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
    </MobileShell>
  );
}

export default App;
