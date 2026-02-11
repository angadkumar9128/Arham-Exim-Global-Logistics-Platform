
import React, { useState, useRef } from 'react';
import { Language, GalleryImage } from '../types';
import { TRANSLATIONS } from '../constants';
import { useI18nText } from '../services/i18nText';

interface AdminProps {
  currentLang: Language;
  gallery: GalleryImage[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryImage[]>>;
  isAdminAuth: boolean;
  onLogin: (user: string, pass: string) => void;
  onLogout: () => void;
}

const Admin: React.FC<AdminProps> = ({ currentLang, gallery, setGallery, isAdminAuth, onLogin, onLogout }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized } = useI18nText();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [editingImage, setEditingImage] = useState<Partial<GalleryImage>>({});
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(user, pass);
  };

  // Camera Support
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      alert("Unable to access camera. Please check permissions.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context?.drawImage(videoRef.current, 0, 0);
      const dataUrl = canvasRef.current.toDataURL('image/webp');
      setEditingImage({ ...editingImage, url: dataUrl });
      stopCamera();
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
    setIsCameraActive(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("File size exceeds 10MB limit.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingImage({ ...editingImage, url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const saveImage = () => {
    if (!editingImage.url) {
      alert("Image source is required.");
      return;
    }
    
    const finalCaption = {
      en: editingImage.caption?.en || 'Gallery Image',
      zh: editingImage.caption?.zh || '图库图片'
    };

    if (editingImage.id) {
      setGallery(prev => prev.map(img => 
        img.id === editingImage.id ? { ...img, ...editingImage, caption: finalCaption } as GalleryImage : img
      ));
    } else {
      const newImg: GalleryImage = {
        id: `img-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        url: editingImage.url,
        caption: finalCaption,
        timestamp: Date.now()
      };
      setGallery(prev => [newImg, ...prev]);
    }
    setIsEditing(false);
    setEditingImage({});
  };

  const deleteImage = (id: string) => {
    if (window.confirm("Confirm deletion of this visual asset? This cannot be undone.")) {
      setGallery(prev => prev.filter(img => img.id !== id));
    }
  };

  if (!isAdminAuth) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-slate-100 w-full max-w-md animate-in zoom-in-95 duration-500">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/30">
              <span className="text-white text-4xl font-black italic">A</span>
            </div>
            <h2 className="text-3xl font-black text-blue-950 tracking-tighter">Admin Portal</h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-3">Logistics Infrastructure Access</p>
          </div>
          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div>
              <input 
                type="text" 
                value={user} 
                onChange={e => setUser(e.target.value)} 
                placeholder="Username" 
                className="w-full p-6 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all font-bold text-sm" 
              />
            </div>
            <div>
              <input 
                type="password" 
                value={pass} 
                onChange={e => setPass(e.target.value)} 
                placeholder="Password" 
                className="w-full p-6 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all font-bold text-sm" 
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95">
              Secure Entry
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-4 bg-slate-50 min-h-screen animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto mt-20">
        {/* Admin Navigation / Header Module */}
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          <div>
            <h1 className="text-4xl font-black text-blue-950 tracking-tighter">Gallery Orchestration</h1>
            <p className="text-slate-500 font-medium mt-2">Manage infrastructure visuals and brand credibility assets.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setIsPreviewMode(!isPreviewMode)} 
              className={`px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all ${isPreviewMode ? 'bg-blue-950 text-white shadow-xl' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}
            >
              {isPreviewMode ? 'Exit User Preview' : 'User Preview Mode'}
            </button>
            <button 
              onClick={() => { setEditingImage({}); setIsEditing(true); }} 
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
            >
              Add New Asset
            </button>
            <button 
              onClick={onLogout} 
              className="bg-red-50 text-red-600 border border-red-100 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-red-600 hover:text-white transition-all"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Assets Grid */}
        {isPreviewMode ? (
          <div className="bg-slate-200/50 p-12 rounded-[4rem] border-4 border-dashed border-slate-300 animate-in fade-in">
             <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {gallery.map(img => (
                  <div key={img.id} className="relative rounded-[2.5rem] overflow-hidden bg-white shadow-sm border border-slate-100 transition-all">
                    <img src={img.url} className="w-full h-full aspect-[4/3] object-cover" alt="Preview"/>
                    <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-blue-950 text-white">
                        <p className="font-black text-lg">{translateLocalized(img.caption)}</p>
                    </div>
                  </div>
                ))}
              </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {gallery.map(img => (
              <div key={img.id} className="group bg-white p-6 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500">
                <div className="relative overflow-hidden rounded-[2.2rem] aspect-video mb-6 bg-slate-100">
                  <img src={img.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Thumbnail"/>
                </div>
                <div className="px-4 mb-6">
                  <h4 className="text-[11px] font-black text-blue-950 uppercase tracking-widest mb-1 line-clamp-1">{img.caption.en}</h4>
                  <p className="text-[10px] text-slate-400 font-bold chinese-text">{img.caption.zh}</p>
                </div>
                <div className="flex space-x-3 px-2">
                  <button 
                    onClick={() => { setEditingImage(img); setIsEditing(true); }} 
                    className="flex-1 bg-blue-50 text-blue-600 py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                  >
                    Modify
                  </button>
                  <button 
                    onClick={() => deleteImage(img.id)} 
                    className="flex-1 bg-slate-50 text-slate-400 py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all"
                  >
                    Discard
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Admin Action Modal (Add/Edit) */}
      {isEditing && (
        <div className="fixed inset-0 z-[150] bg-blue-950/95 backdrop-blur-2xl flex items-center justify-center p-4 lg:p-12 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-5xl p-8 lg:p-16 rounded-[4.5rem] shadow-2xl relative overflow-y-auto max-h-[90vh]">
            <button 
              onClick={() => { setIsEditing(false); stopCamera(); }} 
              className="absolute top-8 right-8 text-slate-400 hover:text-red-500 transition-colors p-4"
            >
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12"/></svg>
            </button>

            <div className="mb-12">
              <h2 className="text-5xl font-black text-blue-950 tracking-tighter">{editingImage.id ? 'Refine Asset' : 'New Visual Asset'}</h2>
              <p className="text-slate-500 font-medium mt-3">Configure source data and localized content for the public gallery.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
              <div className="space-y-10">
                {/* Source Selection Module */}
                <div className="space-y-6">
                  <label className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">Source Input</label>
                  
                  {/* URL Input */}
                  <input 
                    type="text" 
                    placeholder="External Image URL (https://...)" 
                    value={editingImage.url || ''} 
                    onChange={e => setEditingImage({...editingImage, url: e.target.value})} 
                    className="w-full p-6 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all font-bold text-sm" 
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    {/* File Upload */}
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="py-5 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all"
                    >
                      📁 Upload Local
                    </button>
                    {/* Camera Capture - Verbatim restoration of hardware feature */}
                    <button 
                      onClick={startCamera}
                      className="py-5 bg-blue-50 border-2 border-dashed border-blue-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-blue-600 hover:bg-blue-600 hover:text-white transition-all"
                    >
                      📷 Capture Live
                    </button>
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </div>

                {/* Localized Captions Module */}
                <div className="space-y-8 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">English Descriptor</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Automated Shipment Hub" 
                      value={editingImage.caption?.en || ''} 
                      onChange={e => setEditingImage({
                        ...editingImage, 
                        caption: { ...editingImage.caption as any, en: e.target.value }
                      })} 
                      className="w-full p-5 bg-white rounded-2xl border border-slate-100 focus:border-blue-500 outline-none font-bold text-sm" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chinese Descriptor (中文)</label>
                    <input 
                      type="text" 
                      placeholder="例如：自动化物流中心" 
                      value={editingImage.caption?.zh || ''} 
                      onChange={e => setEditingImage({
                        ...editingImage, 
                        caption: { ...editingImage.caption as any, zh: e.target.value }
                      })} 
                      className="w-full p-5 bg-white rounded-2xl border border-slate-100 focus:border-blue-500 outline-none font-bold text-sm chinese-text" 
                    />
                  </div>
                </div>
              </div>

              {/* Live Preview / Camera Module */}
              <div className="space-y-6">
                <label className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">Visual Stage</label>
                <div className="aspect-[4/3] rounded-[3.5rem] bg-slate-100 border-4 border-white shadow-2xl overflow-hidden relative flex items-center justify-center group">
                  {isCameraActive ? (
                    <div className="absolute inset-0 z-10">
                      <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-4">
                        <button onClick={capturePhoto} className="bg-blue-600 text-white p-6 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all">
                           <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>
                        </button>
                        <button onClick={stopCamera} className="bg-red-600 text-white p-6 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all">
                           <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                      </div>
                    </div>
                  ) : editingImage.url ? (
                    <img src={editingImage.url} className="w-full h-full object-cover" alt="Draft Preview"/>
                  ) : (
                    <div className="text-slate-300 text-7xl animate-pulse">🖼️</div>
                  )}
                  <canvas ref={canvasRef} className="hidden" />
                </div>
                
                <div className="p-8 bg-blue-950 rounded-[2.5rem] text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-3">Public Metadata Preview</p>
                  <p className="text-xl font-black">{editingImage.caption?.en || 'Waiting for description...'}</p>
                  <p className="text-blue-300 font-bold chinese-text mt-1">{editingImage.caption?.zh || '等待中文描述...'}</p>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row gap-6 mt-16">
              <button 
                onClick={saveImage} 
                className="flex-[2] bg-blue-600 text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/30 active:scale-95"
              >
                Publish to Gallery
              </button>
              <button 
                onClick={() => { setIsEditing(false); stopCamera(); }} 
                className="flex-1 bg-slate-100 text-slate-500 py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-200 transition-all active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Admin;
