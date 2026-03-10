import React, { useState } from 'react';
import { Search, ShoppingCart, Filter, Link as LinkIcon, X, Plus, Minus, MessageCircle, Send, CheckCircle, ShieldCheck, Truck, ChevronRight } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

const products = [
    { id: 1, name: 'Organic Tomatoes', sub: 'Grade A • Zero-Residue', farm: 'Ravi Farms, Nashik', farmer: 'Ravi Sharma', price: 24, qty: '500 kg', grade: 'A', purity: true, blockchain: true, img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600', desc: 'Freshly harvested Grade A tomatoes, zero pesticide residue verified by OCR soil analysis. Ideal for retail and bulk supermarket supply.', origin: ['Sowed → Mar 2025', 'Harvested → Jun 2025', 'Graded A → Jun 12', 'Blockchain Logged → Jun 13'] },
    { id: 2, name: 'Bell Peppers', sub: 'Grade A+ • Export Quality', farm: 'GreenValley, Pune', farmer: 'Priya Joshi', price: 45, qty: '200 kg', grade: 'A+', purity: true, blockchain: true, img: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=600', desc: 'Export-quality multi-color bell peppers, grown in controlled greenhouses. Perfect for international and premium retail buyers.', origin: ['Sowed → Feb 2025', 'Harvested → May 2025', 'Graded A+ → May 28', 'Blockchain Logged → May 29'] },
    { id: 3, name: 'Onions (Standard)', sub: 'Grade B • Unverified', farm: 'Patil Agro, Solapur', farmer: 'Suresh Patil', price: 14, qty: '2 Tons', grade: 'B', purity: false, blockchain: false, img: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=600', desc: 'Standard grade onions from Solapur, suitable for bulk institutional purchases. Origin not yet blockchain-verified.', origin: [] },
    { id: 4, name: 'Pooled Tomatoes', sub: 'Grade A • Cooperative Pool', farm: 'AgroMind Co-op #12', farmer: 'AgroMind Cooperative', price: 22, qty: '5 Tons', grade: 'A', purity: true, blockchain: true, img: 'https://images.unsplash.com/photo-1518977676369-029ee6231bdc?auto=format&fit=crop&q=80&w=600', desc: 'Consortium lot pooled from 3 verified farms via Ghost Broker. Large-volume contract-ready stock at competitive rates.', origin: ['Farm A → 2T sowed Mar', 'Farm B → 1.5T sowed Mar', 'Farm C → 1.5T sowed Mar', 'Blockchain Pool → Jun 15'] },
];

const OVERLAY = { position: 'fixed', inset: 0, background: 'rgba(44,62,80,0.5)', backdropFilter: 'blur(6px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' };
const MODAL = { background: 'white', borderRadius: 24, boxShadow: '0 30px 80px rgba(0,0,0,0.25)', width: '100%', position: 'relative', overflowY: 'auto' };

export function Storefront() {
    const [cart, setCart] = useState([]); // [{product, qty}]
    const [cartOpen, setCartOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null); // for product detail modal
    const [negotiateProduct, setNegotiateProduct] = useState(null); // for negotiation modal
    const [offerPrice, setOfferPrice] = useState('');
    const [offerQty, setOfferQty] = useState('');
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [negotiateSent, setNegotiateSent] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const totalCartItems = cart.reduce((s, i) => s + i.qty, 0);

    const addToCart = (product) => {
        setCart(prev => {
            const ex = prev.find(i => i.product.id === product.id);
            return ex ? prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { product, qty: 1 }];
        });
    };

    const removeFromCart = (id) => setCart(prev => prev.filter(i => i.product.id !== id));
    const updateQty = (id, delta) => setCart(prev => prev.map(i => i.product.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
    const cartTotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);

    const openNegotiate = (product) => {
        setNegotiateProduct(product);
        setOfferPrice('');
        setOfferQty('');
        setChatMessages([{
            from: 'agent',
            text: `Hello! I'm the AgroMind negotiation agent for ${product.farm}. You can send a direct offer or message the farmer for ${product.name}.`
        }]);
        setNegotiateSent(false);
        setSelectedProduct(null);
    };

    const sendNegotiation = () => {
        if (!offerPrice || !offerQty) return;
        const userMsg = { from: 'user', text: `I'd like to buy ${offerQty} kg of ${negotiateProduct.name} at ₹${offerPrice}/kg.` };
        setChatMessages(prev => [...prev, userMsg]);
        setNegotiateSent(true);
        setTimeout(() => {
            const auto = offerPrice >= negotiateProduct.price
                ? { from: 'agent', text: `✅ Offer accepted! ${negotiateProduct.farmer} agrees to supply ${offerQty} kg at ₹${offerPrice}/kg. A formal invoice will be generated shortly.` }
                : offerPrice >= Math.round(negotiateProduct.price * 0.85)
                    ? { from: 'agent', text: `🤝 Counter-offer from ${negotiateProduct.farmer}: ₹${Math.round((+offerPrice + negotiateProduct.price) / 2)}/kg for ${offerQty} kg. The Ghost Broker recommends accepting this mid-point.` }
                    : { from: 'agent', text: `❌ Offer of ₹${offerPrice}/kg is below floor price. ${negotiateProduct.farmer} requires minimum ₹${Math.round(negotiateProduct.price * 0.85)}/kg. Please revise.` };
            setChatMessages(prev => [...prev, auto]);
        }, 1200);
    };

    const sendChat = () => {
        if (!chatInput.trim()) return;
        setChatMessages(prev => [...prev, { from: 'user', text: chatInput }]);
        const reply = chatInput;
        setChatInput('');
        setTimeout(() => {
            setChatMessages(prev => [...prev, { from: 'agent', text: `Message forwarded to ${negotiateProduct.farmer}. They will respond within 2 hours. The Ghost Broker will also monitor for price opportunities.` }]);
        }, 900);
    };

    const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.farm.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <div className="animate-slide-up" style={{ paddingBottom: '2rem' }}>
            {/* ─── Header ─── */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Montserrat, sans-serif' }}>B2B Marketplace</h1>
                    <p style={{ marginTop: '0.35rem' }}>AI-verified produce, direct from farm, with blockchain provenance.</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-muted)' }} />
                        <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} type="text" placeholder="Search crops, farms…" style={{
                            padding: '0.65rem 1rem 0.65rem 2.3rem', background: 'rgba(255,255,255,0.8)',
                            border: '1.5px solid #E2EBE7', borderRadius: 12, outline: 'none', fontSize: '0.88rem', width: 220
                        }} />
                    </div>
                    <Button variant="secondary" style={{ padding: '0.65rem 1rem' }}><Filter size={17} /></Button>
                    <div style={{ position: 'relative' }}>
                        <Button variant="primary" style={{ padding: '0.65rem 1rem' }} onClick={() => setCartOpen(true)}>
                            <ShoppingCart size={17} />
                        </Button>
                        {totalCartItems > 0 && (
                            <span style={{
                                position: 'absolute', top: -6, right: -6, width: 18, height: 18, borderRadius: '50%',
                                background: '#EF4444', color: 'white', fontSize: 11, fontWeight: 700,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 2px 8px rgba(239,68,68,0.4)'
                            }}>{totalCartItems}</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Trust banner */}
            <div style={{ background: 'rgba(80,200,120,0.06)', border: '1px solid rgba(80,200,120,0.2)', borderRadius: 14, padding: '0.85rem 1.25rem', display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '2rem' }}>
                <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--emerald-dark)' }}>Trust Layer:</span>
                {[['ShieldCheck', 'AI Grade Stamp'], ['CheckCircle', 'Zero-Residue Badge'], ['LinkIcon', 'Blockchain Provenance'], ['Truck', 'Direct from Farm']].map(([, label]) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--slate)', fontWeight: 600 }}>
                        <span style={{ color: 'var(--emerald)' }}>✓</span> {label}
                    </div>
                ))}
            </div>

            {/* Product Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(258px, 1fr))', gap: '1.5rem' }}>
                {filtered.map(p => (
                    <div key={p.id} className="glass-card product-card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
                        {/* Clickable image */}
                        <div className="product-img" style={{ position: 'relative' }} onClick={() => setSelectedProduct(p)}>
                            <img src={p.img} alt={p.name} />
                            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', transition: 'background 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.18)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0)'; }}
                            >
                                <div style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '50%', padding: '0.5rem', opacity: 0 }}
                                    onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                                >
                                    <Search size={20} style={{ color: 'var(--slate)' }} />
                                </div>
                            </div>
                            <div style={{ position: 'absolute', top: 10, left: 10 }}>
                                {p.purity && <Badge type="purity" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>Zero-Residue</Badge>}
                            </div>
                            <div style={{ position: 'absolute', top: 10, right: 10 }}>
                                <span style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)', borderRadius: 999, padding: '4px 12px', fontSize: '0.78rem', fontWeight: 800, color: 'var(--slate)', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>Grade {p.grade}</span>
                            </div>
                            {/* Click hint overlay */}
                            <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.6)', color: 'white', borderRadius: 999, padding: '2px 10px', fontSize: '0.72rem', fontWeight: 600, backdropFilter: 'blur(4px)' }}>
                                Click to view details
                            </div>
                        </div>

                        <div style={{ padding: '1.1rem' }}>
                            <h3 style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--slate)', marginBottom: '0.15rem' }}>{p.name}</h3>
                            <p style={{ fontSize: '0.76rem', color: 'var(--slate-muted)', margin: 0 }}>{p.sub}</p>
                            <p style={{ fontSize: '0.74rem', color: 'var(--slate-muted)', margin: '0.15rem 0 0.6rem' }}>📍 {p.farm}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                                <span style={{ fontWeight: 900, fontSize: '1.3rem', color: 'var(--emerald-dark)', fontFamily: 'monospace' }}>₹{p.price}/kg</span>
                                <span style={{ fontSize: '0.76rem', background: '#F4F8F6', color: 'var(--slate-muted)', padding: '3px 10px', borderRadius: 999, fontWeight: 600 }}>{p.qty}</span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid #EBF2EE', paddingTop: '0.8rem' }}>
                                {p.blockchain && (
                                    <button onClick={() => setSelectedProduct(p)} style={{
                                        width: '100%', padding: '0.45rem', border: '1px solid #D4E8DC', borderRadius: 10,
                                        background: 'rgba(44,62,80,0.04)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        gap: '0.4rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--slate)', transition: 'all 0.2s'
                                    }}
                                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(44,62,80,0.1)'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(44,62,80,0.04)'}
                                    >
                                        <LinkIcon size={13} style={{ color: 'var(--slate-light)' }} /> Blockchain Traceability
                                    </button>
                                )}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                    <Button variant="outline" style={{ width: '100%', borderRadius: 10, fontSize: '0.82rem', padding: '0.5rem' }} onClick={() => openNegotiate(p)}>
                                        <MessageCircle size={14} /> Negotiate
                                    </Button>
                                    <Button style={{ width: '100%', borderRadius: 10, fontSize: '0.82rem', padding: '0.5rem' }} onClick={() => { addToCart(p); setCartOpen(true); }}>
                                        1-Click Offer
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ─── Cart Drawer ─── */}
            {cartOpen && (
                <div style={OVERLAY} onClick={() => setCartOpen(false)}>
                    <div onClick={e => e.stopPropagation()} style={{ ...MODAL, maxWidth: 440, maxHeight: '90vh', marginLeft: 'auto', marginRight: '1rem', borderRadius: 24 }}>
                        <div style={{ padding: '1.5rem', borderBottom: '1px solid #EBF2EE', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ fontWeight: 800, fontSize: '1.1rem' }}>🛒 My Cart ({totalCartItems} items)</h3>
                            <button onClick={() => setCartOpen(false)} style={{ background: '#F4F8F6', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
                        </div>
                        <div style={{ padding: '1rem 1.5rem', overflowY: 'auto', maxHeight: '55vh' }}>
                            {cart.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--slate-muted)' }}>
                                    <ShoppingCart size={40} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
                                    <p>Your cart is empty</p>
                                </div>
                            ) : cart.map(({ product: p, qty }) => (
                                <div key={p.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '0.85rem 0', borderBottom: '1px solid #F4F8F6' }}>
                                    <img src={p.img} alt={p.name} style={{ width: 52, height: 52, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate)' }}>{p.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--slate-muted)' }}>{p.farm}</div>
                                        <div style={{ fontWeight: 700, color: 'var(--emerald-dark)', fontFamily: 'monospace', marginTop: '0.2rem' }}>₹{p.price * qty}</div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <button onClick={() => updateQty(p.id, -1)} style={{ width: 26, height: 26, borderRadius: '50%', background: '#F4F8F6', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={13} /></button>
                                        <span style={{ fontWeight: 700, width: 20, textAlign: 'center', fontSize: '0.9rem' }}>{qty}</span>
                                        <button onClick={() => updateQty(p.id, 1)} style={{ width: 26, height: 26, borderRadius: '50%', background: '#F4F8F6', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={13} /></button>
                                        <button onClick={() => removeFromCart(p.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', marginLeft: 4 }}><X size={15} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {cart.length > 0 && (
                            <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid #EBF2EE' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <span style={{ fontWeight: 600, color: 'var(--slate-muted)' }}>Subtotal</span>
                                    <span style={{ fontWeight: 900, fontSize: '1.2rem', color: 'var(--slate)', fontFamily: 'monospace' }}>₹{cartTotal}</span>
                                </div>
                                <Button style={{ width: '100%' }}>Confirm & Send Bulk Order</Button>
                                <Button variant="outline" style={{ width: '100%', marginTop: '0.5rem' }} onClick={() => { setCartOpen(false); setNegotiateProduct(cart[0]?.product); openNegotiate(cart[0]?.product); }}>
                                    Negotiate Bulk Price
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ─── Product Detail Modal ─── */}
            {selectedProduct && (
                <div style={OVERLAY} onClick={() => setSelectedProduct(null)}>
                    <div onClick={e => e.stopPropagation()} style={{ ...MODAL, maxWidth: 700, maxHeight: '90vh', margin: '1rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                            <img src={selectedProduct.img} alt={selectedProduct.name} style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: '24px 0 0 0' }} />
                            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <button onClick={() => setSelectedProduct(null)} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
                                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                    {selectedProduct.purity && <Badge type="purity">Zero-Residue</Badge>}
                                    <Badge type="emerald">Grade {selectedProduct.grade}</Badge>
                                </div>
                                <h2 style={{ fontWeight: 900, fontSize: '1.4rem', margin: 0 }}>{selectedProduct.name}</h2>
                                <p style={{ fontSize: '0.85rem', margin: 0 }}>{selectedProduct.desc}</p>
                                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--emerald-dark)', fontFamily: 'monospace' }}>₹{selectedProduct.price}/kg</div>
                                <div style={{ fontSize: '0.82rem', color: 'var(--slate-muted)' }}>📍 {selectedProduct.farm} · {selectedProduct.qty} available</div>
                                {selectedProduct.blockchain && selectedProduct.origin.length > 0 && (
                                    <div style={{ background: '#F4F8F6', borderRadius: 12, padding: '0.75rem 1rem' }}>
                                        <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--slate)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <LinkIcon size={14} style={{ color: 'var(--slate-muted)' }} /> Blockchain Provenance
                                        </div>
                                        {selectedProduct.origin.map((o, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--slate-muted)', marginBottom: '0.25rem' }}>
                                                <ChevronRight size={12} style={{ color: 'var(--emerald)', flexShrink: 0 }} /> {o}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: 'auto' }}>
                                    <Button variant="outline" onClick={() => openNegotiate(selectedProduct)} style={{ fontSize: '0.85rem' }}>
                                        <MessageCircle size={14} /> Negotiate
                                    </Button>
                                    <Button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); setCartOpen(true); }} style={{ fontSize: '0.85rem' }}>
                                        Add to Cart
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ─── Negotiation Modal ─── */}
            {negotiateProduct && (
                <div style={OVERLAY} onClick={() => setNegotiateProduct(null)}>
                    <div onClick={e => e.stopPropagation()} style={{ ...MODAL, maxWidth: 520, maxHeight: '90vh', margin: '1rem' }}>
                        {/* Header */}
                        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #EBF2EE', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(135deg, rgba(80,200,120,0.06), rgba(46,139,87,0.03))' }}>
                            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(80,200,120,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <MessageCircle size={20} style={{ color: 'var(--emerald)' }} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate)' }}>Negotiate — {negotiateProduct.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--slate-muted)' }}>via {negotiateProduct.farm} · {negotiateProduct.farmer}</div>
                                </div>
                            </div>
                            <button onClick={() => setNegotiateProduct(null)} style={{ background: '#F4F8F6', border: 'none', borderRadius: '50%', width: 30, height: 30, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={14} /></button>
                        </div>

                        {/* Offer form */}
                        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #F4F8F6' }}>
                            <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--slate)', marginBottom: '0.75rem' }}>
                                Listed at <span style={{ color: 'var(--emerald-dark)', fontFamily: 'monospace' }}>₹{negotiateProduct.price}/kg</span>. Enter your wholesale offer:
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.6rem', alignItems: 'flex-end' }}>
                                <div>
                                    <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--slate-muted)', display: 'block', marginBottom: '0.3rem' }}>Your Price (₹/kg)</label>
                                    <input value={offerPrice} onChange={e => setOfferPrice(e.target.value)} type="number" placeholder={`e.g. ${Math.round(negotiateProduct.price * 0.9)}`}
                                        style={{ width: '100%', padding: '0.6rem 0.8rem', border: '1.5px solid #E2EBE7', borderRadius: 10, fontSize: '0.9rem', outline: 'none', fontFamily: 'monospace' }} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--slate-muted)', display: 'block', marginBottom: '0.3rem' }}>Quantity (kg)</label>
                                    <input value={offerQty} onChange={e => setOfferQty(e.target.value)} type="number" placeholder="e.g. 100"
                                        style={{ width: '100%', padding: '0.6rem 0.8rem', border: '1.5px solid #E2EBE7', borderRadius: 10, fontSize: '0.9rem', outline: 'none', fontFamily: 'monospace' }} />
                                </div>
                                <Button onClick={sendNegotiation} disabled={!offerPrice || !offerQty} style={{ whiteSpace: 'nowrap', height: 38 }}>
                                    Send Offer
                                </Button>
                            </div>
                            {offerPrice && offerQty && (
                                <div style={{ marginTop: '0.6rem', fontSize: '0.8rem', color: 'var(--slate-muted)', padding: '0.5rem 0.75rem', background: '#F4F8F6', borderRadius: 8 }}>
                                    Total value: <strong style={{ color: 'var(--slate)', fontFamily: 'monospace' }}>₹{(+offerPrice * +offerQty).toLocaleString()}</strong>
                                </div>
                            )}
                        </div>

                        {/* Chat */}
                        <div style={{ padding: '1rem 1.5rem', maxHeight: 260, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {chatMessages.map((msg, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
                                    <div className={`chat-bubble chat-bubble-${msg.from === 'user' ? 'system' : 'agent'}`} style={{ maxWidth: '85%' }}>
                                        {msg.from === 'agent' && <span style={{ fontSize: '0.7rem', color: 'var(--emerald)', fontWeight: 700, display: 'block', marginBottom: '0.2rem' }}>🤖 AgroMind Agent</span>}
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Chat input */}
                        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #EBF2EE', display: 'flex', gap: '0.5rem' }}>
                            <input value={chatInput} onChange={e => setChatInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && sendChat()}
                                placeholder="Type a message to the farmer…"
                                style={{ flex: 1, padding: '0.6rem 1rem', border: '1.5px solid #E2EBE7', borderRadius: 12, outline: 'none', fontSize: '0.88rem' }} />
                            <Button onClick={sendChat} style={{ padding: '0.6rem 1rem' }}><Send size={16} /></Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
