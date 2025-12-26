import Navbar from "@/Components/Navbar";
import CounterForm from "@/Components/CounterForm";
import KeywordCard from "@/Components/KeywordCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <main className="flex flex-row justify-between p-8 px-12">
        <div className="flex justify-between w-screen">
          <CounterForm />
          <KeywordCard />
        </div>
      </main>
    </div>
  );
}
