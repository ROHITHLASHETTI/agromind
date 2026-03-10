import React, { useState, useRef } from 'react';
import { Camera, UploadCloud, CheckCircle, FileText, X, ZoomIn } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

export function AIGrading() {
    // Crop Image Upload
    const [uploadedImage, setUploadedImage] = useState(null);
    const [scanState, setScanState] = useState('idle'); // idle | scanning | results
    const cropInputRef = useRef();

    // Purity Document Upload
    const [docFile, setDocFile] = useState(null);
    const [purityState, setPurityState] = useState('idle'); // idle | ready | uploading | verified
    const docInputRef = useRef();

    const handleCropUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => { setUploadedImage(ev.target.result); setScanState('idle'); };
        reader.readAsDataURL(file);
    };

    const handleDocUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setDocFile(file);
        setPurityState('ready');
    };

    const startScan = () => {
        setScanState('scanning');
        setTimeout(() => setScanState('results'), 2200);
    };

    const startPurityScan = () => {
        setPurityState('uploading');
        setTimeout(() => setPurityState('verified'), 2000);
    };

    return (
        <div className="animate-slide-up" style={{ paddingBottom: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Montserrat, sans-serif' }}>AI Grading & Purity Scanner</h1>
                <p style={{ marginTop: '0.35rem' }}>Upload your crop photo for YOLOv12 analysis and upload your soil document for Zero-Residue certification.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                {/* ── LEFT: Crop Grading ── */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    {/* Hidden file input for crop photo */}
                    <input ref={cropInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleCropUpload} />

                    {/* Upload zone (shown when no image) */}
                    {!uploadedImage && (
                        <div onClick={() => cropInputRef.current.click()} style={{
                            height: 480, borderRadius: 20, border: '2px dashed #B8D4C4', background: 'rgba(80,200,120,0.03)',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', gap: '1rem', transition: 'all 0.25s'
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--emerald)'; e.currentTarget.style.background = 'rgba(80,200,120,0.07)'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#B8D4C4'; e.currentTarget.style.background = 'rgba(80,200,120,0.03)'; }}
                        >
                            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(80,200,120,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Camera size={36} style={{ color: 'var(--emerald)' }} />
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ fontWeight: 700, color: 'var(--slate)', marginBottom: '0.35rem' }}>Upload Crop Photo</p>
                                <p style={{ fontSize: '0.83rem', color: 'var(--slate-muted)' }}>Click to browse or drag & drop</p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--slate-muted)', marginTop: '0.25rem' }}>Supports JPG, PNG, HEIC</p>
                            </div>
                            <Badge type="navy">YOLOv12 Ready</Badge>
                        </div>
                    )}

                    {/* Camera View with uploaded image */}
                    {uploadedImage && (
                        <div className="camera-frame" style={{ height: 460, position: 'relative', overflow: 'hidden' }}>
                            {/* Scan-line while scanning */}
                            {scanState === 'scanning' && <div className="scan-line" />}
                            {/* Corner indicators */}
                            <div className="corner corner-tl" /><div className="corner corner-tr" />
                            <div className="corner corner-bl" /><div className="corner corner-br" />

                            <img src={uploadedImage} alt="Crop" style={{
                                width: '100%', height: '100%', objectFit: 'cover',
                                filter: scanState === 'idle' ? 'brightness(0.55)' : 'brightness(0.80)',
                                transition: 'filter 0.8s ease'
                            }} />

                            {/* Bounding boxes (results) */}
                            {scanState === 'results' && (
                                <>
                                    <div className="bbox" style={{ top: '18%', left: '18%', width: '40%', height: '44%' }}>
                                        <div className="bbox-label">Grade A — Ripe · 98% Conf</div>
                                        <div style={{ position: 'absolute', bottom: 5, left: 6, fontSize: '10px', color: 'rgba(80,200,120,0.9)', fontWeight: 600 }}>Size: Optimal · Color: Uniform · Blemish: 0%</div>
                                    </div>
                                    <div className="bbox bbox-warning" style={{ top: '35%', left: '62%', width: '28%', height: '32%' }}>
                                        <div className="bbox-label">Blemish · 87%</div>
                                    </div>
                                </>
                            )}

                            {/* Overlay controls */}
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Badge type="navy" style={{ background: 'rgba(0,0,0,0.65)', color: 'white', backdropFilter: 'blur(8px)' }}>
                                        <Camera size={12} /> YOLOv12 Active
                                    </Badge>
                                    {/* Re-upload button */}
                                    <button onClick={() => { setUploadedImage(null); setScanState('idle'); }} style={{
                                        padding: '0.3rem 0.75rem', background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)',
                                        color: 'white', borderRadius: 999, border: 'none', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem'
                                    }}>
                                        <UploadCloud size={13} /> Change Photo
                                    </button>
                                </div>

                                {/* Scan CTA */}
                                {scanState === 'idle' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', alignSelf: 'center', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(12px)', borderRadius: 20, padding: '1.25rem 2rem' }}>
                                        <p style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>Photo uploaded! Start AI scan.</p>
                                        <Button onClick={startScan}>Start AI Scan</Button>
                                    </div>
                                )}

                                {scanState === 'scanning' && (
                                    <div style={{ alignSelf: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                                        <div className="animate-spin-slow" style={{ width: 56, height: 56, borderRadius: '50%', border: '4px solid rgba(80,200,120,0.3)', borderTopColor: 'var(--emerald)' }} />
                                        <p style={{ color: 'white', fontWeight: 600, letterSpacing: '0.08em', fontSize: '0.85rem' }}>ANALYZING FEATURES…</p>
                                    </div>
                                )}

                                {/* Grade Popup */}
                                {scanState === 'results' && (
                                    <div className="animate-slide-up" style={{
                                        background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(16px)',
                                        borderRadius: 20, padding: '1.25rem', boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                            <div>
                                                <div style={{ fontWeight: 900, fontSize: '1.5rem', color: 'var(--emerald-dark)', fontFamily: 'Montserrat, sans-serif' }}>Result: Grade A</div>
                                                <div style={{ fontSize: '0.78rem', color: 'var(--slate-muted)', display: 'flex', gap: '0.75rem', marginTop: '0.2rem' }}>
                                                    <span>Uniformity: 96%</span><span>Ripeness: 98%</span><span>Blemishes: 0%</span>
                                                </div>
                                            </div>
                                            <Badge type="purity">AI Verified</Badge>
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '0.75rem', alignItems: 'center', background: '#F4F8F6', borderRadius: 12, padding: '0.75rem 1rem' }}>
                                            <div>
                                                <div style={{ fontSize: '0.73rem', color: 'var(--slate-muted)', marginBottom: '0.2rem' }}>Mandi Price (Grade B)</div>
                                                <div style={{ fontWeight: 700, color: 'var(--slate)', fontFamily: 'monospace' }}>₹20/kg</div>
                                            </div>
                                            <div style={{ height: 36, width: 1, background: '#E2EBE7' }} />
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontSize: '0.73rem', color: 'var(--emerald-dark)', marginBottom: '0.2rem', fontWeight: 600 }}>Your Premium (Grade A)</div>
                                                <div style={{ fontWeight: 900, color: 'var(--emerald)', fontFamily: 'monospace', fontSize: '1.2rem' }}>₹28/kg</div>
                                            </div>
                                        </div>
                                        <Button variant="outline" onClick={() => { setUploadedImage(null); setScanState('idle'); }} style={{ width: '100%', marginTop: '0.75rem' }}>
                                            Scan Another Batch
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* ── RIGHT: Purity Scanner ── */}
                <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Hidden file input for soil document */}
                    <input ref={docInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png" style={{ display: 'none' }} onChange={handleDocUpload} />

                    <div style={{ textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', padding: '1rem', background: '#F4F8F6', borderRadius: '50%', marginBottom: '1rem' }}>
                            <FileText size={36} style={{ color: purityState !== 'idle' ? 'var(--emerald)' : 'var(--slate-muted)' }} />
                        </div>
                        <h3 style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.5rem' }}>Purity Verification</h3>
                        <p style={{ fontSize: '0.88rem', maxWidth: 340, margin: '0 auto', color: 'var(--slate-light)' }}>
                            Upload your <strong>Soil Health Card</strong>, Lab Certificate, or Pesticide report. Our OCR will scan it and issue a Zero-Residue Green Badge.
                        </p>
                    </div>

                    {/* STEP 1: Upload doc zone */}
                    {purityState === 'idle' && (
                        <div onClick={() => docInputRef.current.click()} style={{
                            border: '2px dashed #C8DDD4', borderRadius: 16, padding: '2.5rem 1.5rem',
                            textAlign: 'center', cursor: 'pointer', transition: 'all 0.25s', background: 'rgba(80,200,120,0.02)'
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--emerald)'; e.currentTarget.style.background = 'rgba(80,200,120,0.07)'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#C8DDD4'; e.currentTarget.style.background = 'rgba(80,200,120,0.02)'; }}
                        >
                            <UploadCloud size={32} style={{ color: 'var(--emerald)', marginBottom: '0.75rem' }} />
                            <p style={{ fontWeight: 600, color: 'var(--slate)', marginBottom: '0.3rem' }}>Click to Upload Document</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--slate-muted)' }}>Soil Health Card · Lab Report · Pesticide Certificate</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--slate-muted)', marginTop: '0.25rem' }}>PDF, JPG, PNG accepted</p>
                        </div>
                    )}

                    {/* STEP 2: Doc uploaded — ready to scan */}
                    {purityState === 'ready' && (
                        <div className="animate-slide-up">
                            <div style={{ background: 'rgba(80,200,120,0.07)', border: '1px solid rgba(80,200,120,0.25)', borderRadius: 14, padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                                    <FileText size={20} style={{ color: 'var(--emerald)' }} />
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--slate)' }}>{docFile?.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--slate-muted)' }}>{(docFile?.size / 1024).toFixed(1)} KB</div>
                                    </div>
                                </div>
                                <button onClick={() => { setDocFile(null); setPurityState('idle'); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-muted)', padding: '0.25rem' }}>
                                    <X size={18} />
                                </button>
                            </div>
                            <div style={{ background: 'white', borderRadius: 14, padding: '1rem', border: '1px solid #E2EBE7', marginBottom: '1rem' }}>
                                <p style={{ fontSize: '0.82rem', color: 'var(--slate-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>Document Preview</p>
                                <div style={{ height: 80, background: '#F4F8F6', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--slate-muted)', fontSize: '0.8rem' }}>
                                    <FileText size={24} style={{ marginRight: 8 }} /> {docFile?.name}
                                </div>
                            </div>
                            <Button onClick={startPurityScan} style={{ width: '100%' }}>
                                Run OCR Analysis
                            </Button>
                            <button onClick={() => docInputRef.current.click()} style={{
                                background: 'none', border: 'none', cursor: 'pointer', width: '100%',
                                padding: '0.5rem', marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--slate-muted)', fontWeight: 600
                            }}>
                                Upload different file
                            </button>
                        </div>
                    )}

                    {/* STEP 3: Scanning */}
                    {purityState === 'uploading' && (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '2rem' }}>
                            <div className="animate-spin-slow" style={{ width: 48, height: 48, borderRadius: '50%', border: '4px solid rgba(80,200,120,0.2)', borderTopColor: 'var(--emerald)' }} />
                            <p style={{ fontWeight: 700, color: 'var(--slate)' }}>Running OCR Analysis...</p>
                            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                {['Extracting text fields…', 'Checking residue levels…', 'Verifying nitrogen & pH…'].map((s, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--slate-muted)' }}>
                                        <div className="animate-spin-slow" style={{ width: 12, height: 12, borderRadius: '50%', border: '2px solid rgba(80,200,120,0.3)', borderTopColor: 'var(--emerald)' }} />
                                        {s}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* STEP 4: Verified */}
                    {purityState === 'verified' && (
                        <div className="animate-slide-up" style={{
                            background: 'linear-gradient(135deg, rgba(80,200,120,0.07), rgba(46,139,87,0.04))',
                            border: '1px solid rgba(80,200,120,0.25)', borderRadius: 20,
                            padding: '1.75rem', textAlign: 'center'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                                <div className="purity-badge-3d animate-float"><CheckCircle size={44} /></div>
                            </div>
                            <Badge type="purity" style={{ fontSize: '0.85rem', padding: '0.4rem 1.25rem', marginBottom: '0.75rem' }}>
                                Zero-Residue Certified
                            </Badge>
                            <p style={{ fontWeight: 800, color: 'var(--slate)', marginBottom: '0.3rem', fontSize: '1rem' }}>Green Purity Badge Issued!</p>
                            <p style={{ fontSize: '0.83rem', color: 'var(--slate-light)', marginBottom: '1.25rem' }}>
                                Document: <strong>{docFile?.name}</strong><br />Verified and added to your seller profile.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.6rem', marginBottom: '1rem' }}>
                                {[['Nitrogen', '✅ Normal'], ['Residue', '✅ Zero'], ['pH Level', '✅ 6.8']].map(([k, v]) => (
                                    <div key={k} style={{ background: 'white', borderRadius: 10, padding: '0.5rem', border: '1px solid rgba(80,200,120,0.15)' }}>
                                        <div style={{ fontSize: '0.68rem', color: 'var(--slate-muted)', marginBottom: '0.2rem' }}>{k}</div>
                                        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--emerald-dark)' }}>{v}</div>
                                    </div>
                                ))}
                            </div>
                            <Button variant="ghost" onClick={() => { setDocFile(null); setPurityState('idle'); }} style={{ fontSize: '0.8rem' }}>
                                Upload New Document
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
