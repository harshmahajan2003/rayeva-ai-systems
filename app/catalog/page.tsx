'use client';

import { useState } from 'react';

export default function CatalogPage() {
    const [product, setProduct] = useState({
        name: "Bamboo Fiber Lunch Box",
        description: "Leak-proof reusable lunch box made from bamboo fiber. BPA free. Microwave safe. Designed for eco-conscious office workers.",
        material: "Bamboo Fiber",
        price: 499
    });

    const [aiResult, setAiResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/catalog/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product),
            });
            const data = await res.json();
            if (data.success) {
                setAiResult(data.data);
            } else {
                alert("Error: " + data.error);
            }
        } catch (err) {
            alert("Failed to connect to AI service.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in" style={{ padding: '2rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>Module 1: AI Auto-Category & Tag Generator</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                <section className="glass-card">
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Product Details</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="input-group">
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.4rem' }}>Product Name</label>
                            <input
                                value={product.name}
                                onChange={e => setProduct({ ...product, name: e.target.value })}
                                style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.8rem', color: 'white' }}
                            />
                        </div>
                        <div className="input-group">
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.4rem' }}>Description</label>
                            <textarea
                                value={product.description}
                                onChange={e => setProduct({ ...product, description: e.target.value })}
                                rows={4}
                                style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.8rem', color: 'white', resize: 'none' }}
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="input-group">
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.4rem' }}>Material</label>
                                <input
                                    value={product.material}
                                    onChange={e => setProduct({ ...product, material: e.target.value })}
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.8rem', color: 'white' }}
                                />
                            </div>
                            <div className="input-group">
                                <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.4rem' }}>Price (INR)</label>
                                <input
                                    type="number"
                                    value={product.price}
                                    onChange={e => setProduct({ ...product, price: Number(e.target.value) })}
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.8rem', color: 'white' }}
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleGenerate}
                            disabled={loading}
                            className="btn btn-primary"
                            style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
                        >
                            {loading ? 'Analyzing with AI...' : 'Generate Metadata'}
                        </button>
                    </div>
                </section>

                <section className="glass-card" style={{ background: 'rgba(16, 185, 129, 0.03)' }}>
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--secondary)' }}>AI Generated Output</h3>

                    {aiResult ? (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Primary Category</span>
                                    <div style={{ fontWeight: '600', color: 'var(--primary)' }}>{aiResult.primary_category}</div>
                                </div>
                                <div>
                                    <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Sub Category</span>
                                    <div style={{ fontWeight: '600' }}>{aiResult.sub_category}</div>
                                </div>
                            </div>

                            <div>
                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: '0.5rem' }}>Sustainability Filters</span>
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    {aiResult.sustainability_filters.map((f: string) => (
                                        <span key={f} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--primary)', borderRadius: '4px' }}>
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: '0.5rem' }}>SEO Tags</span>
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    {aiResult.seo_tags.map((tag: string) => (
                                        <span key={tag} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', border: '1px solid var(--border)', borderRadius: '4px' }}>
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px dashed var(--border)' }}>
                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: '0.5rem' }}>Structured JSON stored in Database</span>
                                <pre style={{ fontSize: '0.7rem', overflowX: 'auto' }}>
                                    {JSON.stringify(aiResult, null, 2)}
                                </pre>
                            </div>
                        </div>
                    ) : (
                        <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.2)', textAlign: 'center' }}>
                            Enter product details and click "Generate" <br /> to see AI in action.
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
