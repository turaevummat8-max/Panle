export default function Card({ title, value }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-soft">
      <h3 className="text-gray-500">{title}</h3>
      <h2 className="text-2xl font-bold">{value}</h2>

      <div className="w-full bg-gray-200 h-2 rounded mt-3">
        <div className="bg-primary h-2 rounded w-2/3"></div>
      </div>
    </div>
  );
}