import AboutUs from "@/components/about-us";
import Art from "@/components/art";
import Cocktails from "@/components/cocktails";
import Hero from "@/components/hero";
import Menu from "@/components/menu";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <Cocktails />
      <AboutUs />
      <Art />
      <Menu />
    </div>
  );
}
