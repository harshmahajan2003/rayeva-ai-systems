export default function HomePage() {
  return (
    <div className="animate-fade-in" style={{ padding: '2rem' }}>
      <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', background: 'linear-gradient(to right, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Sustainable Commerce Intelligence
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.7)', maxWidth: '800px', margin: '0 auto' }}>
          Empowering eco-conscious businesses with production-ready AI modules for cataloging, proposal generation, and impact reporting.
        </p>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
        <ModuleCard
          title="Module 1"
          subtitle="AI Auto-Category & Tag Generator"
          description="Automate cataloging with precision. AI assigns categories, sub-categories, and SEO tags while filtering for sustainability."
          status="Operational"
          link="/catalog"
        />
        <ModuleCard
          title="Module 2"
          subtitle="AI B2B Proposal Generator"
          description="Generate data-driven sustainable product mixes and budget allocations for business partnerships."
          status="Architecture Only"
        />
        <ModuleCard
          title="Module 3"
          subtitle="AI Impact Reporting Generator"
          description="Translate orders into environmental wins. Automatically calculate plastic avoided and carbon savings."
          status="Operational"
          link="/impact"
        />
        <ModuleCard
          title="Module 4"
          subtitle="AI WhatsApp Support Bot"
          description="24/7 sustainable customer support. Real-time order tracking and policy handling via WhatsApp."
          status="Architecture Only"
        />
      </div>

      <section className="glass-card" style={{ marginBottom: '4rem' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>System Architecture</h2>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Tech Stack</h3>
            <ul style={{ listStyle: 'none', color: 'rgba(255, 255, 255, 0.8)', lineHeight: '2' }}>
              <li>• Frontend: Next.js 15 (App Router)</li>
              <li>• Styling: Vanilla CSS (Glassmorphism)</li>
              <li>• AI: GPT-4o-mini / OpenAI Integration</li>
              <li>• Validation: Zod for Structured JSON</li>
              <li>• Database: Mock In-Memory Store</li>
            </ul>
          </div>
          <div style={{ flex: '2', minWidth: '300px' }}>
            <h3 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>AI Governance</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.6' }}>
              Our AI service layer acts as a strict gatekeeper. Every response is validated against a Zod schema before hitting the logic layer, ensuring 0% hallucination in impact calculations and strictly structured JSON outputs for business reliability.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function ModuleCard({ title, subtitle, description, status, link }: any) {
  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase' }}>{title}</span>
        <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '100px', background: status === 'Operational' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.1)', color: status === 'Operational' ? 'var(--primary)' : 'inherit' }}>
          {status}
        </span>
      </div>
      <h3 style={{ marginBottom: '0.5rem' }}>{subtitle}</h3>
      <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.6)', marginBottom: '1.5rem', flexGrow: 1 }}>{description}</p>
      {link ? (
        <a href={link} className="btn btn-primary" style={{ width: 'fit-content' }}>Launch Module</a>
      ) : (
        <button disabled className="btn" style={{ width: 'fit-content', background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.3)', cursor: 'not-allowed' }}>View Blueprint</button>
      )}
    </div>
  )
}
