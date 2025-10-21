export default function TemplateB({ data }) {
  return (
    <div className="font-serif">
      <h1 className="text-2xl font-semibold text-blue-700">{data.name}</h1>
      <h2 className="text-lg text-gray-500">{data.title}</h2>
      <p className="mt-3 text-gray-700 italic leading-relaxed">
        {data.summary}
      </p>
    </div>
  );
}
