export default function TemplateA({ data }) {
  return (
    <div>
      <h1 className="text-3xl font-bold">{data.name}</h1>
      <h2 className="text-xl text-gray-600">{data.title}</h2>
      <p className="mt-2">{data.summary}</p>
    </div>
  );
}
