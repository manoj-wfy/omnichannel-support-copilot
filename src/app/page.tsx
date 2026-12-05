import TicketDashboard from '@/features/copilot/components/TicketDashboard';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
            Support Copilot
          </h1>
          <p className="text-gray-500">
            AI-powered assistant for customer support agents.
          </p>
        </header>
        
        <TicketDashboard />
      </div>
    </main>
  );
}