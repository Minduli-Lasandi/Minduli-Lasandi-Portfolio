const keywords = [
    'Natural Language Processing',
    'Machine Learning',
    'Large Language Models',
    'Text Processing',
    'Information Extraction',
    'Text Summarisation',
    'Optical Character Recognition'
]
export default function ResearchInterests() {
   return (
    <section id="research" className="section" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div className="section-inner" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '1.25rem 3rem', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', paddingTop: '2rem', paddingBottom: '2rem' }}>
            <h2 style={{ flex: '0 0 14rem', fontFamily: 'DM Serif Display, serif', fontWeight: 400, fontSize: '1.4rem' }}>
                Research Interests
            </h2>
            <div style={{ flex: '1 1 20rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {keywords.map(k => (
                <span key={k} style={{ borderRadius: 'var(--radius)', padding: '0.35rem 0.9rem', border: '1px solid var(--border)', background: 'var(--surface)', fontSize: '0.9rem', color: 'var(--text)' }}>                        {k}
                    </span>
                ))}
            </div>
        </div>
    </section>
)
}