'use client';

import { useState, useEffect } from 'react';

export default function ImpactPage() {
    const [items, setItems] = useState([
        { name: "Bamboo Lunch Boxes", quantity: 10 },
        { name: "Compostable Paper Straws", quantity: 50 }
    ]);
    const [report, setReport] = useState<any>(null);
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        const res = await fetch('/api/impact/generate');
        const data = await res.json();
        if (data.success) setHistory(data.data);
    };

    const addItem = () => setItems([...items, { name: "", quantity: 1 }]);
    const updateItem = (index: number, field: string, value: any) => {
        const newItems = [...items];
        (newItems[index] as any)[field] = field === 'quantity' ? Number(value) : value;
        setItems(newItems);
    };

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/impact/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderItems: items }),
            });
            const data = await res.json();
            if (data.success) {
                setReport(data.data);
                fetchHistory();
            } else {
                alert("Error: " + data.error);
            }
        } catch (err) {
            alert("Failed to generate impact statement.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in" style={{ padding: '2rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>Module 3: AI Impact Reporting Generator</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <section className="glass-card">
                        <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>New Order Impact</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {items.map((item, index) => (
                                <div key={index} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem' }}>
                                    <input
                                        placeholder="Item Name"
                                        value={item.name}
                                        onChange={e => updateItem(index, 'name', e.target.value)}
                                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.6rem', color: 'white' }}
                                    />
                                    <input
                                        type="number"
                                        placeholder="Qty"
                                        value={item.quantity}
                                        onChange={e => updateItem(index, 'quantity', e.target.value)}
                                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.6rem', color: 'white' }}
                                    />
                                </div>
                            ))}
                            <button onClick={addItem} style={{ background: 'none', border: '1px dashed var(--border)', color: 'rgba(255,255,255,0.5)', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem' }}>
                                + Add Another Item
                            </button>
                            <button
                                onClick={handleGenerate}
                                disabled={loading}
                                className="btn btn-primary"
                                style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
                            >
                                {loading ? 'Calculating Impact...' : 'Generate Impact Statement'}
                            </button>
                        </div>
                    </section>

                    <section className="glass-card">
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Reporting Logic (Business Grounding)</h3>
                        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' }}>
                            AI adheres to strict logic-based assumptions: <br />
                            • 1 Lunch Box = 1 plastic container avoided <br />
                            • 1 Paper Straw = 1 plastic straw replaced <br />
                            • Carbon factors: Straw (0.001kg), Container (0.02kg)
                        </p>
                    </section>
                </div>

                <div>
                    {report && (
                        <section className="glass-card animate-fade-in" style={{ marginBottom: '2rem', border: '1px solid var(--primary)' }}>
                            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)', display: 'flex', justifyContent: 'space-between' }}>
                                Latest Impact Report
                                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{report.order_id}</span>
                            </h3>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div style={{ padding: '1.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '1rem', textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)' }}>{report.plastic_items_avoided}</div>
                                    <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.5rem' }}>Plastic Items Avoided</div>
                                </div>
                                <div style={{ padding: '1.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '1rem', textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--secondary)' }}>{report.carbon_avoided_kg.toFixed(3)}kg</div>
                                    <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.5rem' }}>Carbon Emissions Saved</div>
                                </div>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: '0.3rem' }}>Local Sourcing Impact</span>
                                <p style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>{report.local_impact_summary}</p>
                            </div>

                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '4px solid var(--accent)' }}>
                                <span style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: '700', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>Human-Readable Statement</span>
                                <p style={{ fontSize: '1.1rem', fontWeight: '500', color: 'white' }}>"{report.impact_statement}"</p>
                            </div>
                        </section>
                    )}

                    <section className="glass-card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Impact History</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {history.length > 0 ? history.map((h, i) => (
                                <div key={i} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '0.75rem', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: '600' }}>{h.order_id}</div>
                                        <div style={{ fontSize: '0.7rem', opacity: 0.5 }}>{new Date(h.timestamp).toLocaleString()}</div>
                                    </div>
                                    <div style={{ color: 'var(--primary)', fontWeight: '700' }}>-{h.plastic_items_avoided} Plastic</div>
                                </div>
                            )) : (
                                <div style={{ padding: '2rem', textAlign: 'center', color: 'rgba(255,255,255,0.2)' }}>No history yet</div>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
