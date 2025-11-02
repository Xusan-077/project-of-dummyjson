import HomeItem from "../../components/HomeItem/HomeItem";
import { newsData } from "../../Constants/Constants";

export default function Home() {
  return (
    <section className="min-h-[76vh]">
      <div className="container">
        <h2 className="text-[30px] text-center mb-[30px] text-[#1e2a78] font-semibold">Latest news</h2>
        <ul className="grid grid-cols-3 gap-[30px]">
          {newsData.map((el) => (
            <HomeItem key={el.id} {...el} />
          ))}
        </ul>
      </div>
    </section>
  );
}
