import Banner from "../components/Banner";
import CardPanel from "../components/CardPanel";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFBFB] pb-16">
      <Banner />
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <CardPanel />
      </div>
    </main>
  );
}