const WEDDING_PRESETS = {
  'warm-romance': {
    id: 'warm-romance',
    name: 'Warm Romance',
    description: 'Tone ấm áp lãng mạn, dâng trào cảm xúc tiệc cưới',
    brightness: 6,
    contrast: -4,
    temperature: 25,
    tint: 10,
    saturation: 12,
    softGlow: 30,
    vignette: 15
  },
  'bright-airy': {
    id: 'bright-airy',
    name: 'Bright & Airy',
    description: 'Trong trẻo, tươi sáng, làm nổi bật váy cưới trắng',
    brightness: 18,
    contrast: 8,
    temperature: -6,
    tint: -8,
    saturation: 10,
    softGlow: 20,
    vignette: 0
  },
  'vintage-film': {
    id: 'vintage-film',
    name: 'Vintage Film',
    description: 'Phong cách ảnh phim cưới hoài niệm, cổ điển',
    brightness: -4,
    contrast: -12,
    temperature: 18,
    tint: 14,
    saturation: -8,
    softGlow: 25,
    vignette: 22
  },
  'moody-dramatic': {
    id: 'moody-dramatic',
    name: 'Moody Dramatic',
    description: 'Độ tương phản cao, phong cách nghệ thuật chiều sâu',
    brightness: -10,
    contrast: 28,
    temperature: -12,
    tint: 4,
    saturation: -18,
    softGlow: 15,
    vignette: 35
  },
  'classic-bw': {
    id: 'classic-bw',
    name: 'Classic Elegant B&W',
    description: 'Đen trắng vượt thời gian, tôn vinh từng khoảnh khắc',
    brightness: 2,
    contrast: 22,
    temperature: 0,
    tint: 0,
    saturation: -100,
    softGlow: 20,
    vignette: 18
  }
};

module.exports = {
  name: 'wedding-photo-editor',
  apply(ctx) {
    ctx.service('weddingPhotoEditor', {
      listPresets() {
        return Object.values(WEDDING_PRESETS);
      },
      getPreset(id) {
        return WEDDING_PRESETS[id] || null;
      }
    });

    if (ctx.tools) {
      ctx.tools.register({
        name: 'wedding_photo_adjust',
        description: 'Áp dụng bộ lọc preset màu đám cưới và tinh chỉnh thông số hình ảnh.',
        parameters: {
          type: 'object',
          properties: {
            presetId: {
              type: 'string',
              enum: ['warm-romance', 'bright-airy', 'vintage-film', 'moody-dramatic', 'classic-bw'],
              description: 'Mã bộ lọc màu tiệc cưới'
            },
            adjustments: {
              type: 'object',
              properties: {
                brightness: { type: 'number', minimum: -100, maximum: 100 },
                contrast: { type: 'number', minimum: -100, maximum: 100 },
                temperature: { type: 'number', minimum: -100, maximum: 100 },
                saturation: { type: 'number', minimum: -100, maximum: 100 },
                softGlow: { type: 'number', minimum: 0, maximum: 100 },
                vignette: { type: 'number', minimum: 0, maximum: 100 }
              }
            }
          },
          required: ['presetId']
        },
        async execute(args) {
          const basePreset = WEDDING_PRESETS[args.presetId] || WEDDING_PRESETS['warm-romance'];
          const finalConfig = { ...basePreset, ...(args.adjustments || {}) };

          return {
            success: true,
            presetApplied: basePreset.name,
            config: finalConfig,
            message: `Đã áp dụng thành công bộ lọc tiệc cưới "${basePreset.name}".`
          };
        }
      });
    }
  }
};
