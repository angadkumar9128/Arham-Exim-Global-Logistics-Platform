
import React from 'react';

interface MapViewProps {
  address: string;
}

const MapView: React.FC<MapViewProps> = ({ address }) => {
  // Using the standard embed format which does not require a specific API key for location display
  const mapQuery = encodeURIComponent(address);
  const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl h-[450px] relative group" data-ai-module="map-view">
      <iframe
        title="Arham Exim Vapi Headquarters Map"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={mapUrl}
        className="grayscale-[0.2] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
      ></iframe>
      <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-white/20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs">📍</div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-blue-950">Vapi Headquarters</p>
            <p className="text-[9px] text-slate-500 font-bold mt-0.5">Gujarat, India</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
