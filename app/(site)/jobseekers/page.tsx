export default function JobSeekersPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">Job Seekers</h1>
      <p className="text-gray-700 mb-8">
        Submit your resume and let us match you to positions aligned with your skills, experience, 
        and career goals.
      </p>

      <a
        href="/success"
        className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Upload Resume (Coming Soon — via API)
      </a>
    </div>
  );
}
