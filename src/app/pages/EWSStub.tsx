interface StubProps {
  title: string;
  subtitle: string;
  icon: string;
}

export function EWSStub({ title, subtitle, icon }: StubProps) {
  return (
    <div className="p-5 flex flex-col items-center justify-center min-h-96" style={{ fontFamily: 'Cairo, sans-serif' }}>
      <div className="text-5xl mb-4">{icon}</div>
      <h2 className="text-white text-xl font-bold mb-2">{title}</h2>
      <p className="text-[#5A9A9D] text-sm text-center max-w-md">{subtitle}</p>
      <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-2xl">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-24 rounded-xl border border-[#1A4A4D] animate-pulse" style={{ background: '#0A2E31' }} />
        ))}
      </div>
    </div>
  );
}
