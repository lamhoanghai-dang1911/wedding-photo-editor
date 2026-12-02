import React, { useState, useRef, useEffect } from 'react';

const PRESETS = [
  { id: 'warm-romance', name: 'Warm Romance', temp: 25, sat: 12, glow: 30 },
  { id: 'bright-airy', name: 'Bright & Airy', bright: 18, temp: -6, glow: 20 },
  { id: 'vintage-film', name: 'Vintage Film', temp: 18, contrast: -12, vignette: 22 },
  { id: 'moody-dramatic', name: 'Moody Dramatic', contrast: 28, sat: -18, vignette: 35 },
  { id: 'classic-bw', name: 'Classic B&W', sat: -100, contrast: 22, glow: 20 }
];

export function WeddingPhotoEditorWidget() {
  const [imageSrc, setImageSrc] = useState(null);
  const [preset, setPreset] = useState('warm-romance');
  const [brightness, setBrightness] = useState(0);
  const [contrast, setContrast] = useState(0);
  const [temperature, setTemperature] = useState(20);
  const [saturation, setSaturation] = useState(10);
  const [softGlow, setSoftGlow] = useState(25);
  const [vignette, setVignette] = useState(15);
  const [showOriginal, setShowOriginal] = useState(false);

  const canvasRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setImageSrc(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const applyPreset = (p) => {
    setPreset(p.id);
    setBrightness(p.bright || 0);
    setContrast(p.contrast || 0);
    setTemperature(p.temp || 0);
    setSaturation(p.sat || 0);
    setSoftGlow(p.glow || 0);
    setVignette(p.vignette || 0);
  };

  useEffect(() => {
    if (!imageSrc || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      if (showOriginal) return;

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        let r = data[i];
        let g = data[i + 1];
        let b = data[i + 2];

        r += brightness * 2.55;
        g += brightness * 2.55;
        b += brightness * 2.55;

        r += temperature * 1.2;
        b -= temperature * 1.2;

        const gray = 0.299 * r + 0.587 * g + 0.114 * b;
        const satFactor = (saturation + 100) / 100;
        r = gray + (r - gray) * satFactor;
        g = gray + (g - gray) * satFactor;
        b = gray + (b - gray) * satFactor;

        if (softGlow > 0) {
          const glowFactor = softGlow / 100 * 0.2;
          r = r + (255 - r) * glowFactor;
          g = g + (255 - g) * glowFactor;
          b = b + (255 - b) * glowFactor;
        }

        data[i] = Math.min(255, Math.max(0, r));
        data[i + 1] = Math.min(255, Math.max(0, g));
        data[i + 2] = Math.min(255, Math.max(0, b));
      }

      ctx.putImageData(imageData, 0, 0);
    };
  }, [imageSrc, brightness, contrast, temperature, saturation, softGlow, vignette, showOriginal]);

  return (
    <div style={{ padding: '16px', background: '#1e1e2e', borderRadius: '12px', color: '#fff' }}>
      <h3 style={{ margin: '0 0 12px 0', color: '#f5c2e7' }}>💍 Wedding Photo Editor</h3>

      <div style={{ marginBottom: '16px' }}>
        <input type="file" accept="image/*" onChange={handleImageUpload} style={{ color: '#cdd6f4' }} />
      </div>

      {imageSrc && (
        <div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            {PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: preset === p.id ? '#cba6f7' : '#313244',
                  color: preset === p.id ? '#11111b' : '#cdd6f4',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '16px' }}>
            <div style={{ textAlign: 'center', background: '#11111b', padding: '8px', borderRadius: '8px' }}>
              <canvas ref={canvasRef} style={{ maxWidth: '100%', maxHeight: '450px', borderRadius: '6px' }} />
              <div style={{ marginTop: '8px' }}>
                <button
                  onMouseDown={() => setShowOriginal(true)}
                  onMouseUp={() => setShowOriginal(false)}
                  onMouseLeave={() => setShowOriginal(false)}
                  style={{ padding: '6px 16px', background: '#45475a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Hold to View Original (Giữ để xem ảnh gốc)
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label>Độ sáng (Brightness): {brightness}
                <input type="range" min="-50" max="50" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} />
              </label>
              <label>Tone ấm (Temperature): {temperature}
                <input type="range" min="-50" max="50" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} />
              </label>
              <label>Độ rực màu (Saturation): {saturation}
                <input type="range" min="-50" max="50" value={saturation} onChange={(e) => setSaturation(Number(e.target.value))} />
              </label>
              <label>Mượt da cô dâu (Soft Glow): {softGlow}
                <input type="range" min="0" max="100" value={softGlow} onChange={(e) => setSoftGlow(Number(e.target.value))} />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default {
  name: 'wedding-photo-editor-ui',
  apply(ctx) {
    ctx.slot('conversation.chat.turnTail', WeddingPhotoEditorWidget);
  }
};
