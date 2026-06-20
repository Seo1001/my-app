function MobileShell({ children }) {
  return (
    <main className="min-h-screen bg-[#070812] px-3 py-4 sm:px-4 sm:py-6">
      {/* 모바일 우선으로 만들되 큰 화면에서는 앱 프레임이 자연스럽게 넓어집니다. */}
      <section className="mx-auto flex min-h-[calc(100vh-32px)] w-full max-w-[375px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#10111f] shadow-soft sm:max-w-[430px]">
        {children}
      </section>
    </main>
  );
}

export default MobileShell;
