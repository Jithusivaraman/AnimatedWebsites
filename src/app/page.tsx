import dynamic from "next/dynamic";
import Sections from "@/components/Sections";

const WatchScene = dynamic(() => import("@/components/WatchScene"), { ssr: false });

export default function Home() {
  return (
    <main className="relative bg-black w-full text-white min-h-screen">
      <WatchScene />
      <Sections />
    </main>
  );
}
