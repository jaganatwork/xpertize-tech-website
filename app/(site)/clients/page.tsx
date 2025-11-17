export default function ClientsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">Hire Top Talent</h1>
      <p className="text-gray-700 mb-8">
        Looking to scale your engineering team? We deliver high-quality candidates rapidly, with
        AI-supported screening to reduce hiring cycles.
      </p>

      <a
        href="/success"
        className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Request Talent (Coming Soon — via API)
      </a>
    </div>
  );
}
