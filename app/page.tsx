import HeroCta from "@/components/ui/HeroCta";
import Logo from "@/components/ui/Logo";
import Tagline from "@/components/ui/Tagline";

export default function Home() {
  return (
    <main className=" flex flex-col items-center justify-center min-h-screen">
      <Logo/>
      <Tagline />
      <HeroCta />
    </main>
  );
}
