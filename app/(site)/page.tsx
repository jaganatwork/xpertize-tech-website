export default function HomePage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-gray-900 mb-6">
        Transforming Talent Acquisition with AI + Expertise
      </h1>

      <p className="text-lg text-gray-600 mb-10 max-w-2xl">
        Xpertize Tech AI Solutions LLC is a next-generation staffing and consulting firm helping 
        organizations build high-performance teams in Software Engineering, QA Automation, DevOps, 
        Cloud, Data, and AI.
      </p>

      <div className="flex gap-4">
        <a
          href="/clients"
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Hire Talent
        </a>
        <a
          href="/jobseekers"
          className="px-6 py-3 bg-gray-800 text-white rounded-md hover:bg-gray-900"
        >
          Submit Resume
        </a>
      </div>
    </section>
  );
}
