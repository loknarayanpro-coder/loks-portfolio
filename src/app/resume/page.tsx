import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience, Education, and Skills of M. Lok Narayan.",
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] pt-32 px-6 md:px-24 pb-32">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-[var(--off-white)] hover:text-[var(--accent-red)] transition-colors duration-300 mb-16 uppercase tracking-widest text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
        
        <h1 className="text-6xl md:text-8xl font-light font-serif silver-gradient-text mb-6 pb-4">
          Curriculum Vitae.
        </h1>

        <p className="text-xl md:text-2xl font-light leading-relaxed text-[var(--off-white)] mb-16 border-l-2 border-[var(--soft-black)] pl-6">
          Creative Web Developer experienced in front-end and back-end development. Enhanced application functionality through effective collaboration, code troubleshooting, and third-party service integration. Delivered impactful website traffic growth via strategic design and testing initiatives.
        </p>
        
        {/* Experience Section */}
        <section className="mb-24">
          <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--off-white)] mb-12 border-b border-[var(--soft-black)] pb-4">01. Experience</h2>
          
          <div className="space-y-16">
            <div className="group">
              <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-4">
                <h3 className="text-2xl md:text-3xl font-serif text-[var(--foreground)]">Intern</h3>
                <span className="text-sm text-[var(--off-white)] tracking-widest uppercase mt-2 md:mt-0">02/2026 – 04/2026</span>
              </div>
              <h4 className="text-lg text-[var(--off-white)] mb-6">Infosys Technologies — Chennai, India (Remote)</h4>
              <ul className="space-y-3 text-[var(--off-white)] font-light leading-relaxed">
                <li className="flex items-start gap-4"><span className="text-[var(--foreground)] mt-1">✦</span>Collaborated with team members to troubleshoot and debug code, improving software reliability.</li>
                <li className="flex items-start gap-4"><span className="text-[var(--foreground)] mt-1">✦</span>Collaborated with team members to design and implement RESTful APIs.</li>
                <li className="flex items-start gap-4"><span className="text-[var(--foreground)] mt-1">✦</span>Integrated third-party services and tools to enhance application functionality.</li>
                <li className="flex items-start gap-4"><span className="text-[var(--foreground)] mt-1">✦</span>Provided technical support to end-users, resolving concerns to enhance customer satisfaction.</li>
                <li className="flex items-start gap-4"><span className="text-[var(--foreground)] mt-1">✦</span>Collaborated with senior developers and designers to implement responsive website using HTML, CSS, JavaScript, and PHP, improving user experience.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-24">
          <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--off-white)] mb-12 border-b border-[var(--soft-black)] pb-4">02. Education</h2>
          
          <div className="space-y-12">
            <div>
              <div className="flex flex-col md:flex-row justify-between md:items-baseline mb-2">
                <h3 className="text-2xl font-serif text-[var(--foreground)]">Bachelor of Engineering: Computer Science Engineering</h3>
                <span className="text-sm text-[var(--off-white)] tracking-widest uppercase mt-2 md:mt-0">Expected in 08/2028</span>
              </div>
              <h4 className="text-lg text-[var(--off-white)]">Velammal Institute Of Technology — Chennai, India</h4>
            </div>
          </div>
        </section>

        {/* Skills & Software Section */}
        <section className="mb-24">
          <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--off-white)] mb-12 border-b border-[var(--soft-black)] pb-4">03. Competencies</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-serif text-[var(--foreground)] mb-6">Technical Software (Advanced)</h3>
              <ul className="space-y-2 text-[var(--off-white)] font-light">
                <li>Full Stack Development</li>
                <li>Web Designing</li>
                <li>Poster Designing</li>
                <li>Usage of AI Tools</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-serif text-[var(--foreground)] mb-6">Soft Skills & Workflow</h3>
              <ul className="space-y-2 text-[var(--off-white)] font-light">
                <li>Problem-solving & Analytical thinking</li>
                <li>Multitasking and organization</li>
                <li>Teamwork and collaboration</li>
                <li>Quick learner & Adaptability</li>
                <li>Presentation & Communication skills</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section>
          <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--off-white)] mb-12 border-b border-[var(--soft-black)] pb-4">04. Certifications</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-[var(--off-white)] font-light">
            <div className="flex justify-between border-b border-[var(--soft-black)] py-2">
              <span>Full Stack Developer</span>
              <span className="text-xs uppercase tracking-widest">02/2026</span>
            </div>
            <div className="flex justify-between border-b border-[var(--soft-black)] py-2">
              <span>Python Development Course</span>
              <span className="text-xs uppercase tracking-widest">06/2026</span>
            </div>
            <div className="flex justify-between border-b border-[var(--soft-black)] py-2">
              <span>Vibe Coding Course</span>
              <span className="text-xs uppercase tracking-widest">04/2026</span>
            </div>
            <div className="flex justify-between border-b border-[var(--soft-black)] py-2">
              <span>Certified Canva Designer</span>
              <span className="text-xs uppercase tracking-widest">04/2026</span>
            </div>
            <div className="flex justify-between border-b border-[var(--soft-black)] py-2">
              <span>Marketing with Canva</span>
              <span className="text-xs uppercase tracking-widest">04/2026</span>
            </div>
            <div className="flex justify-between border-b border-[var(--soft-black)] py-2">
              <span>NCAT</span>
              <span className="text-xs uppercase tracking-widest">05/2025</span>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
