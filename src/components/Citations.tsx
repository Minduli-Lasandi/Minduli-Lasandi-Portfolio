import { useEffect, useState } from 'react'

export default function Citations({ doi, url }: { doi?: string; url?: string }) {
    const [count, setCount] = useState(0)
    const arxivId = url?.match(/arxiv\.org\/abs\/([\d.]+)/)?.[1]
    const id = doi ?? (arxivId ? `10.48550/arXiv.${arxivId}` : undefined)

    useEffect(() => {
        if (!id) return
        fetch(`https://api.openalex.org/works/doi:${id}`)
            .then(res => (res.ok ? res.json() : null))
            .then(data => setCount(data?.cited_by_count ?? 0))
            .catch(() => {})
    }, [id])

    if (count === 0) return null
   return (
    <span style={{ marginLeft: 'auto', color: 'var(--accent)', fontSize: '0.9rem', fontWeight: 500 }}>
        Cited by {count}
    </span>
)
}