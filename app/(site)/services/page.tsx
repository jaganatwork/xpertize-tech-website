export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-10">Our Services</h1>

      <ul className="space-y-6">
        <li>
          <h2 className="text-2xl font-semibold">IT Staffing (Contract, C2H, Full-Time)</h2>
          <p className="text-gray-700">
            Skilled engineers across Frontend, Backend, QA, DevOps, and Cloud.
          </p>
        </li>

        <li>
          <h2 className="text-2xl font-semibold">QA Automation & SDET Placement</h2>
          <p className="text-gray-700">
            Specialists in Cypress, Playwright, Selenium, API testing, and frameworks.
          </p>
        </li>

        <li>
          <h2 className="text-2xl font-semibold">Cloud & DevOps Talent</h2>
          <p className="text-gray-700">
            AWS, Azure, GCP engineers, CI/CD, Kubernetes, Terraform experts.
          </p>
        </li>

        <li>
          <h2 className="text-2xl font-semibold">AI-Enhanced Screening</h2>
          <p className="text-gray-700">
            NLP-powered resume parsing, skill-matching, and automated ranking.
          </p>
        </li>
      </ul>
    </div>
  );
}
