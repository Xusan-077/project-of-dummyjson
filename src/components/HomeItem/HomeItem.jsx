export default function HomeItem({ title, text }) {
  return (
    <li className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg min-h-[250px] transition-all duration-300">
      <h2 className="text-xl font-bold text-[#1e2a78] mb-3 leading-snug">
        {title}
      </h2>
      <p className="text-gray-600 text-[15px] leading-relaxed">{text}</p>
    </li>
  );
}
