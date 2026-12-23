import InvestigateButton from "@/components/InvestigateButton";
import SystemStatus from "@/components/SystemStatus";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">AI Kubernetes Agent</h1>
      <p className="text-lg text-slate-600">Troubleshoot Kubernetes with AI</p>
      <InvestigateButton />
      <SystemStatus />
    </main>
  );
}
