const keywords = [
    'Natural Language Processing',
    'Low-Resource Languages',
    'Sinhala NLP',
    'Legal Text Processing',
    'Information Extraction',
    'Text Summarisation',
]

export default function ResearchInterests() {
    return (
        <section id="research" className="section interests-section">
            <div className="section-inner">
                <h2 className="section-title">Research Interests</h2>
                <ul className="keyword-list">
                    {keywords.map(k => (
                        <li key={k} className="keyword">{k}</li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
