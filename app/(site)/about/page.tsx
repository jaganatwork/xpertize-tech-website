export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">About Us</h1>
      <p className="text-lg text-gray-700 leading-relaxed">
        Xpertize Tech AI Solutions LLC is a specialized staffing and technology consulting company 
        focused on delivering top technical talent and AI-enhanced hiring solutions. 
        With deep expertise in Healthcare, Financial Services, Retail, and Enterprise IT, 
        we help organizations accelerate delivery, reduce time-to-hire, and elevate team productivity.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Our Mission</h2>
      <p className="text-gray-700">
        To combine human expertise with AI intelligence to deliver exceptional staffing outcomes 
        for both clients and job seekers.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Why Choose Us?</h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2">
        <li>AI-powered resume matching and screening</li>
        <li>Deep industry knowledge in Healthcare, Finance, and Cloud Engineering</li>
        <li>Faster candidate pipelines and reduced hiring delays</li>
        <li>Personalized support for clients and candidates</li>
      </ul>
    </div>
  );
}
