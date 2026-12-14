/* ==========================================================================
   STAR PLY HOME — Interactive Digital Business Card Application
   ========================================================================== */
(function () {
  "use strict";

  const BUSINESS_DATA = {
    name: "STAR PLY HOME",
    tagline: "Plywood, Hardware, Interiors & Bathware",
    landline: "0135-2738788",
    landlineTel: "01352738788",
    mobile: "8923305337",
    mobileDisplay: "+91 89233 05337",
    mobileTel: "+918923305337",
    whatsappIntl: "918923305337",
    addressLines: [
      "Shop No. 6, Joselin Complex,",
      "Near Anjali Dairy, Doon Vihar Colony,",
      "Jakhan, Dehradun (U.K.)"
    ],
    fullAddress: "Shop No. 6, Joselin Complex, Near Anjali Dairy, Doon Vihar Colony, Jakhan, Dehradun (U.K.)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(
      "STAR PLY HOME, Shop No. 6, Joselin Complex, Near Anjali Dairy, Doon Vihar Colony, Jakhan, Dehradun, Uttarakhand"
    )
  };

  const CATEGORIES = [
    {
      id: "plywood",
      title: "Plywood",
      desc: "Structural and interior plywood sheets selected for furniture, cabinetry, panelling, and residential carpentry.",
      image: "images/cat-plywood.jpg"
    },
    {
      id: "block-board",
      title: "Block Board",
      desc: "Stable solid-core block boards ideal for long wardrobe shutters, bookshelves, study tables, and partition work.",
      image: "images/cat-blockboard.jpg"
    },
    {
      id: "teak-ply",
      title: "Teak Ply",
      desc: "Natural warm teak-faced plywood sheets suited for refined wood panelling, accent surfaces, and bespoke joinery.",
      image: "images/cat-teak.jpg"
    },
    {
      id: "hardware",
      title: "Hardware",
      desc: "Architectural locks, hinges, drawer channels, cabinet handles, tower bolts, and precision door fittings.",
      image: "images/cat-hardware.jpg"
    },
    {
      id: "paints",
      title: "Paints",
      desc: "Interior and exterior wall finishes, wood primers, enamels, and painting essentials for lasting surface colour.",
      image: "images/cat-paints.jpg"
    },
    {
      id: "electrical-items",
      title: "Electrical Items",
      desc: "Modular switches, socket plates, LED interior lighting fixtures, distribution accessories, and wiring essentials.",
      image: "images/cat-electrical.jpg"
    },
    {
      id: "modular-kitchen",
      title: "Modular Kitchen",
      desc: "Tailored kitchen hardware, corner organizers, soft-close drawers, tall unit accessories, and surface finishes.",
      image: "images/cat-kitchen.jpg"
    },
    {
      id: "flash-doors",
      title: "Flash Doors",
      desc: "Solid and veneer-finished flush doors engineered for strength, smooth alignment, and architectural entrances.",
      image: "images/cat-doors.jpg"
    },
    {
      id: "sanitary-items",
      title: "Sanitary Items",
      desc: "Contemporary ceramic wash basins, commodes, vanity tops, and essential sanitaryware for modern bathrooms.",
      image: "images/cat-sanitary.jpg"
    },
    {
      id: "bath-fittings",
      title: "Bath Fittings",
      desc: "Rain showers, basin mixers, diverters, health faucets, and sleek bathroom hardware in refined metallic finishes.",
      image: "images/cat-bath.jpg"
    }
  ];

  const GALLERY_ITEMS = [
    {
      category: "Showroom Overview",
      title: "STAR PLY HOME — Material & Display Experience",
      caption: "Explore curated plywood sheets, architectural hardware boards, modular kitchen fittings, and bathware.",
      image: "images/hero-showroom.jpg"
    },
    {
      category: "Plywood",
      title: "Layered Hardwood Plywood Sheets",
      caption: "Precision-pressed multi-ply panels ready for custom furniture and architectural millwork.",
      image: "images/cat-plywood.jpg"
    },
    {
      category: "Block Board",
      title: "Solid Timber-Core Block Boards",
      caption: "Dimensional stability and crisp edges crafted for full-height wardrobes and broad shutters.",
      image: "images/cat-blockboard.jpg"
    },
    {
      category: "Teak Ply",
      title: "Natural Teak Wood Grain Veneer Panels",
      caption: "Rich golden-brown grain patterns designed for statement walls, doors, and premium interiors.",
      image: "images/cat-teak.jpg"
    },
    {
      category: "Flash Doors",
      title: "Architectural Teak Flush Doors",
      caption: "Clean-lined solid flush doors paired with brushed metal lever handles.",
      image: "images/cat-doors.jpg"
    },
    {
      category: "Modular Kitchen",
      title: "Warm Wood & Stone Kitchen Spaces",
      caption: "Functional storage solutions, soft-close channels, and durable cabinet surfaces.",
      image: "images/cat-kitchen.jpg"
    },
    {
      category: "Hardware",
      title: "Architectural Handles, Hinges & Locks",
      caption: "Coordinated brushed brass and stainless steel hardware for doors and cabinetry.",
      image: "images/cat-hardware.jpg"
    },
    {
      category: "Paints",
      title: "Curated Interior Paints & Finishes",
      caption: "Refined wall colours, primers, and finishing supplies for balanced room palettes.",
      image: "images/cat-paints.jpg"
    },
    {
      category: "Electrical Items",
      title: "Modular Switches & Warm LED Lighting",
      caption: "Sleek wall plates, dimmers, and recessed architectural illumination.",
      image: "images/cat-electrical.jpg"
    },
    {
      category: "Sanitary Items",
      title: "Minimalist Ceramic Basins & Commodes",
      caption: "Clean porcelain silhouettes paired seamlessly with timber vanities.",
      image: "images/cat-sanitary.jpg"
    },
    {
      category: "Bath Fittings",
      title: "Shower Mixers, Faucets & Accessories",
      caption: "Contemporary bath fittings crafted for smooth daily performance.",
      image: "images/cat-bath.jpg"
    }
  ];

  const IMAGE_DIMS = {
    "images/hero-showroom.jpg": [1100, 618],
    "images/cat-plywood.jpg": [1024, 1024],
    "images/cat-blockboard.jpg": [1100, 825],
    "images/cat-teak.jpg": [1100, 825],
    "images/cat-hardware.jpg": [1024, 1024],
    "images/cat-paints.jpg": [1100, 825],
    "images/cat-electrical.jpg": [1100, 733],
    "images/cat-kitchen.jpg": [1100, 825],
    "images/cat-doors.jpg": [1100, 825],
    "images/cat-sanitary.jpg": [1100, 618],
    "images/cat-bath.jpg": [1100, 825]
  };

  function createResponsivePicture(jpgSrc, alt, opts) {
    const o = opts || {};
    const stem = jpgSrc.replace(/\.jpg$/i, "");
    const dims = IMAGE_DIMS[jpgSrc] || [1100, 825];

    const picture = document.createElement("picture");
    const source = document.createElement("source");
    source.type = "image/webp";
    source.srcset = `${stem}-640.webp 640w, ${stem}.webp 1100w`;
    source.sizes = o.sizes || "(max-width: 767px) 78vw, 380px";

    const img = document.createElement("img");
    if (o.className) img.className = o.className;
    img.src = jpgSrc;
    img.alt = alt;
    img.width = dims[0];
    img.height = dims[1];
    img.loading = o.eager ? "eager" : "lazy";
    img.decoding = "async";

    picture.append(source, img);
    return picture;
  }

  /* ========================================================================
     UTILITIES
     ======================================================================== */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function getCanonicalProfileUrl() {
    try {
      const href = window.location.href;
      if (href && !href.startsWith("about:")) {
        return href.split("#")[0];
      }
    } catch (_) {
      /* ignore */
    }
    return "https://starplyhome.dehradun.local/";
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return true;
      }
    } catch (_) {
      /* fallback below */
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      if (ta.setSelectionRange) ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) {
        showToast(successMsg);
        return true;
      }
    } catch (_) {
      /* ignore */
    }
    showToast("Copy unavailable in this browser.");
    return false;
  }

  function sanitizeTenDigitPhone(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith("0")) {
      digits = digits.slice(1);
    }
    return digits;
  }

  function triggerDownloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 250);
  }

  /* ========================================================================
     PURE-JS QR CODE GENERATOR (Byte Mode, ECC-L, Versions 1..8)
     ======================================================================== */
  const encodeQR = (function () {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    for (let i = 0, x = 1; i < 255; i++) {
      EXP[i] = x;
      EXP[i + 255] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }

    function gfMul(a, b) {
      return a && b ? EXP[LOG[a] + LOG[b]] : 0;
    }

    function rsGenPoly(ecLen) {
      let poly = [1];
      for (let i = 0; i < ecLen; i++) {
        const next = new Array(poly.length + 1).fill(0);
        const factor = EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      return poly;
    }

    function rsEncode(data, ecLen) {
      const gen = rsGenPoly(ecLen);
      const res = new Uint8Array(data.length + ecLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 1; j < gen.length; j++) {
            res[i + j] ^= gfMul(gen[j], coef);
          }
        }
      }
      return Array.from(res.slice(data.length));
    }

    // [version, dataCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] (ECC-L)
    const SPECS = [
      null,
      [1, 19, 7, 1, 19, 0, 0],
      [2, 34, 10, 1, 34, 0, 0],
      [3, 55, 15, 1, 55, 0, 0],
      [4, 80, 20, 1, 80, 0, 0],
      [5, 108, 26, 1, 108, 0, 0],
      [6, 136, 18, 2, 68, 0, 0],
      [7, 156, 20, 2, 78, 0, 0],
      [8, 194, 24, 2, 97, 0, 0]
    ];

    const ALIGN = [
      null,
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42]
    ];

    function bchFormat(bits) {
      let d = bits << 10;
      const g = 0x537;
      for (let i = 14; i >= 10; i--) {
        if ((d >> i) & 1) d ^= g << (i - 10);
      }
      return ((bits << 10) | d) ^ 0x5412;
    }

    function bchVersion(ver) {
      let d = ver << 12;
      const g = 0x1f25;
      for (let i = 17; i >= 12; i--) {
        if ((d >> i) & 1) d ^= g << (i - 12);
      }
      return (ver << 12) | d;
    }

    return function (text) {
      const bytes = Array.from(new TextEncoder().encode(String(text || "")));
      let spec = null;
      for (let v = 1; v < SPECS.length; v++) {
        if (bytes.length + 2 <= SPECS[v][1]) {
          spec = SPECS[v];
          break;
        }
      }
      if (!spec) {
        spec = SPECS[8];
        bytes.length = spec[1] - 2;
      }

      const [ver, totalData, ecPerBlock, g1Count, g1Len, g2Count, g2Len] = spec;
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      };

      pushBits(0b0100, 4); // Byte mode
      pushBits(bytes.length, 8);
      for (const b of bytes) pushBits(b, 8);
      for (let i = 0; i < 4 && bits.length < totalData * 8; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);

      const dataWords = [];
      for (let i = 0; i < bits.length; i += 8) {
        let w = 0;
        for (let j = 0; j < 8; j++) w = (w << 1) | bits[i + j];
        dataWords.push(w);
      }
      const pad = [0xec, 0x11];
      let pi = 0;
      while (dataWords.length < totalData) {
        dataWords.push(pad[pi++ % 2]);
      }

      const dataBlocks = [];
      const ecBlocks = [];
      let offset = 0;
      for (let i = 0; i < g1Count; i++) {
        const blk = dataWords.slice(offset, offset + g1Len);
        offset += g1Len;
        dataBlocks.push(blk);
        ecBlocks.push(rsEncode(blk, ecPerBlock));
      }
      for (let i = 0; i < g2Count; i++) {
        const blk = dataWords.slice(offset, offset + g2Len);
        offset += g2Len;
        dataBlocks.push(blk);
        ecBlocks.push(rsEncode(blk, ecPerBlock));
      }

      const codewords = [];
      const maxDataLen = Math.max(g1Len, g2Len);
      for (let i = 0; i < maxDataLen; i++) {
        for (const blk of dataBlocks) {
          if (i < blk.length) codewords.push(blk[i]);
        }
      }
      for (let i = 0; i < ecPerBlock; i++) {
        for (const blk of ecBlocks) {
          codewords.push(blk[i]);
        }
      }

      const size = ver * 4 + 17;
      const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
      const reserved = Array.from({ length: size }, () => new Uint8Array(size));

      const setMod = (r, c, val, isRes) => {
        if (r < 0 || c < 0 || r >= size || c >= size) return;
        mat[r][c] = val ? 1 : 0;
        if (isRes) reserved[r][c] = 1;
      };

      const drawFinder = (r0, c0) => {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const rr = r0 + r;
            const cc = c0 + c;
            if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
            const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
            const dark =
              inOuter &&
              (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
            setMod(rr, cc, dark ? 1 : 0, true);
          }
        }
      };

      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      for (let i = 8; i < size - 8; i++) {
        const v = i % 2 === 0 ? 1 : 0;
        setMod(6, i, v, true);
        setMod(i, 6, v, true);
      }

      const centers = ALIGN[ver];
      for (const r0 of centers) {
        for (const c0 of centers) {
          if (reserved[r0][c0]) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setMod(r0 + dr, c0 + dc, dark ? 1 : 0, true);
            }
          }
        }
      }

      setMod(size - 8, 8, 1, true);

      // Reserve format cells
      for (let i = 0; i < 9; i++) {
        if (i !== 6) {
          reserved[8][i] = 1;
          reserved[i][8] = 1;
        }
      }
      for (let i = 0; i < 8; i++) {
        reserved[8][size - 1 - i] = 1;
        reserved[size - 1 - i][8] = 1;
      }

      if (ver >= 7) {
        const vb = bchVersion(ver);
        for (let i = 0; i < 18; i++) {
          const bit = (vb >> i) & 1;
          const r = Math.floor(i / 3);
          const c = size - 11 + (i % 3);
          setMod(r, c, bit, true);
          setMod(c, r, bit, true);
        }
      }

      // Place data bits (right-to-left zig-zag columns)
      const bitStream = [];
      for (const cw of codewords) {
        for (let b = 7; b >= 0; b--) bitStream.push((cw >> b) & 1);
      }

      let bi = 0;
      let up = true;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (let rowIdx = 0; rowIdx < size; rowIdx++) {
          const r = up ? size - 1 - rowIdx : rowIdx;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (!reserved[r][c]) {
              const bit = bi < bitStream.length ? bitStream[bi++] : 0;
              mat[r][c] = bit;
            }
          }
        }
        up = !up;
      }

      // Mask 2 ((col % 3) === 0) or best of 0..7 for cleanest contrast
      let bestMask = 0;
      let bestScore = Infinity;
      const maskFns = [
        (r, c) => (r + c) % 2 === 0,
        (r) => r % 2 === 0,
        (_, c) => c % 3 === 0,
        (r, c) => (r + c) % 3 === 0,
        (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
        (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
        (r, c) => (((r * c) % 2 + (r * c) % 3) % 2) === 0,
        (r, c) => (((r + c) % 2 + (r * c) % 3) % 2) === 0
      ];

      const makeMasked = (maskId) => {
        const m = mat.map((row) => Int8Array.from(row));
        const fn = maskFns[maskId];
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (!reserved[r][c] && fn(r, c)) {
              m[r][c] ^= 1;
            }
          }
        }
        const fmt = bchFormat((0b01 << 3) | maskId);
        for (let i = 0; i < 15; i++) {
          const bit = (fmt >> i) & 1;
          if (i < 6) m[8][i] = bit;
          else if (i < 8) m[8][i + 1] = bit;
          else m[8][size - 15 + i] = bit;

          if (i < 8) m[size - 1 - i][8] = bit;
          else if (i === 8) m[7][8] = bit;
          else m[14 - i][8] = bit;
        }
        return m;
      };

      for (let maskId = 0; maskId < 8; maskId++) {
        const m = makeMasked(maskId);
        let penalty = 0;
        let darkCount = 0;
        for (let r = 0; r < size; r++) {
          let runH = 1;
          let runV = 1;
          for (let c = 0; c < size; c++) {
            if (m[r][c]) darkCount++;
            if (c > 0) {
              if (m[r][c] === m[r][c - 1]) runH++;
              else {
                if (runH >= 5) penalty += runH - 2;
                runH = 1;
              }
              if (m[c][r] === m[c - 1][r]) runV++;
              else {
                if (runV >= 5) penalty += runV - 2;
                runV = 1;
              }
            }
          }
          if (runH >= 5) penalty += runH - 2;
          if (runV >= 5) penalty += runV - 2;
        }
        const pct = (darkCount * 100) / (size * size);
        penalty += Math.floor(Math.abs(pct - 50) / 5) * 10;
        if (penalty < bestScore) {
          bestScore = penalty;
          bestMask = maskId;
        }
      }

      return makeMasked(bestMask);
    };
  })();

  function drawQrToCanvas(canvas, text, opts) {
    if (!canvas) return;
    const o = Object.assign({ dark: "#142D25", light: "#FFFFFF", quiet: 2 }, opts);
    const matrix = encodeQR(text);
    const n = matrix.length;
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = o.light;
    ctx.fillRect(0, 0, w, h);

    const total = n + o.quiet * 2;
    const cell = Math.min(w, h) / total;
    const ox = (w - n * cell) / 2;
    const oy = (h - n * cell) / 2;

    ctx.fillStyle = o.dark;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) {
          ctx.fillRect(
            Math.floor(ox + c * cell),
            Math.floor(oy + r * cell),
            Math.ceil(cell),
            Math.ceil(cell)
          );
        }
      }
    }
  }

  /* ========================================================================
     DIGITAL VISITING CARD RENDERER (HIGH-RES PNG + A5 PDF EXPORT)
     ======================================================================== */
  function fillRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function loadImageSafe(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? current + " " + word : word;
      if (ctx.measureText(candidate).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  async function renderVisitingCardCanvas() {
    const W = 1260;
    const H = 740;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Warm ivory architectural backdrop
    ctx.fillStyle = "#FAF6EE";
    ctx.fillRect(0, 0, W, H);

    // Outer subtle border frame
    ctx.strokeStyle = "#C8A45D";
    ctx.lineWidth = 3;
    fillRoundRect(ctx, 20, 20, W - 40, H - 40, 26);
    ctx.stroke();

    // Left Deep Forest Green panel
    ctx.save();
    fillRoundRect(ctx, 32, 32, 430, H - 64, 20);
    ctx.clip();
    const grad = ctx.createLinearGradient(32, 32, 462, H - 32);
    grad.addColorStop(0, "#1E3F35");
    grad.addColorStop(1, "#142D25");
    ctx.fillStyle = grad;
    ctx.fillRect(32, 32, 430, H - 64);

    // Subtle wood strip on far left of green panel
    ctx.fillStyle = "#5C3A21";
    ctx.fillRect(32, 32, 12, H - 64);
    ctx.fillStyle = "#B92B27";
    ctx.fillRect(44, 32, 5, H - 64);
    ctx.restore();

    // Showroom thumbnail inside left panel bottom or top
    const heroImg = await loadImageSafe("images/hero-showroom.jpg");
    if (heroImg) {
      ctx.save();
      fillRoundRect(ctx, 64, 58, 366, 204, 16);
      ctx.clip();
      const scale = Math.max(366 / heroImg.width, 204 / heroImg.height);
      const dw = heroImg.width * scale;
      const dh = heroImg.height * scale;
      ctx.drawImage(heroImg, 64 + (366 - dw) / 2, 58 + (204 - dh) / 2, dw, dh);
      ctx.restore();

      ctx.strokeStyle = "rgba(200, 164, 93, 0.7)";
      ctx.lineWidth = 2;
      fillRoundRect(ctx, 64, 58, 366, 204, 16);
      ctx.stroke();
    }

    // Star Crest + Digital Business Card title on left panel
    ctx.fillStyle = "#FFFFFF";
    fillRoundRect(ctx, 64, 286, 54, 54, 14);
    ctx.fill();
    ctx.fillStyle = "#B92B27";
    ctx.beginPath();
    const cx = 91, cy = 313, outer = 16, inner = 7;
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? outer : inner;
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = cx + rad * Math.cos(ang);
      const py = cy + rad * Math.sin(ang);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#C8A45D";
    ctx.font = "700 13px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("DIGITAL VISITING CARD", 132, 308);
    ctx.fillStyle = "#FAF6EE";
    ctx.font = "700 22px Georgia, serif";
    ctx.fillText("STAR PLY HOME", 132, 334);

    // QR box centered on bottom of green panel
    const qrBoxSize = 204;
    const qrBoxX = 64;
    const qrBoxY = 368;
    ctx.fillStyle = "#FFFFFF";
    fillRoundRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 18);
    ctx.fill();
    ctx.strokeStyle = "#C8A45D";
    ctx.lineWidth = 2;
    ctx.stroke();

    const qrOff = document.createElement("canvas");
    qrOff.width = 176;
    qrOff.height = 176;
    drawQrToCanvas(qrOff, getCanonicalProfileUrl(), { dark: "#142D25", light: "#FFFFFF", quiet: 2 });
    ctx.drawImage(qrOff, qrBoxX + 14, qrBoxY + 14);

    ctx.fillStyle = "#E4D3AD";
    ctx.font = "600 15px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Scan QR to open", qrBoxX + qrBoxSize + 20, qrBoxY + 62);
    ctx.fillText("digital card,", qrBoxX + qrBoxSize + 20, qrBoxY + 86);
    ctx.fillText("maps & enquiry", qrBoxX + qrBoxSize + 20, qrBoxY + 110);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 14px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Dehradun (U.K.)", qrBoxX + qrBoxSize + 20, qrBoxY + 150);

    // Footnote inside left panel
    ctx.fillStyle = "rgba(250, 246, 238, 0.72)";
    ctx.font = "600 13px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Plywood  |  Hardware  |  Interiors  |  Bathware", 64, H - 56);

    // Right Column: Header, Categories & Exact Contact Details
    const rx = 502;
    const maxW = W - rx - 54;

    ctx.fillStyle = "#5C3A21";
    ctx.font = "700 14px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("PLYWOOD  •  HARDWARE  •  INTERIOR SOLUTIONS", rx, 82);

    ctx.fillStyle = "#1E3F35";
    ctx.font = "700 48px Georgia, serif";
    ctx.fillText(BUSINESS_DATA.name, rx, 138);

    // Gold + Wood underline bar
    ctx.fillStyle = "#B92B27";
    ctx.fillRect(rx, 156, 60, 4);
    ctx.fillStyle = "#C8A45D";
    ctx.fillRect(rx + 66, 156, 110, 4);

    ctx.fillStyle = "#2E261F";
    ctx.font = "600 17px 'Segoe UI', Arial, sans-serif";
    const catLabel = "COMPLETE RANGE AVAILABLE";
    ctx.fillStyle = "#5C3A21";
    ctx.font = "700 13px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(catLabel, rx, 198);

    // Category pill chips (2 columns x 5 rows)
    const chipW = Math.floor((maxW - 14) / 2);
    const chipH = 38;
    CATEGORIES.forEach((cat, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx0 = rx + col * (chipW + 14);
      const cy0 = 214 + row * (chipH + 10);

      ctx.fillStyle = "#FFFFFF";
      fillRoundRect(ctx, cx0, cy0, chipW, chipH, 10);
      ctx.fill();
      ctx.strokeStyle = "rgba(92, 58, 33, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Gold bullet dot
      ctx.fillStyle = "#C8A45D";
      ctx.beginPath();
      ctx.arc(cx0 + 18, cy0 + chipH / 2, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#1E3F35";
      ctx.font = "600 15px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(cat.title, cx0 + 32, cy0 + 24);
    });

    // Contact & Address Card
    const cardY = 468;
    const cardH = 214;
    ctx.fillStyle = "#FFFFFF";
    fillRoundRect(ctx, rx, cardY, maxW, cardH, 18);
    ctx.fill();
    ctx.strokeStyle = "#C8A45D";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Phones row
    ctx.fillStyle = "#5C3A21";
    ctx.font = "700 12px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("LANDLINE", rx + 24, cardY + 34);
    ctx.fillText("MOBILE & WHATSAPP", rx + 280, cardY + 34);

    ctx.fillStyle = "#1E3F35";
    ctx.font = "700 22px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(BUSINESS_DATA.landline, rx + 24, cardY + 64);
    ctx.fillText(BUSINESS_DATA.mobileDisplay, rx + 280, cardY + 64);

    // Divider
    ctx.strokeStyle = "rgba(92, 58, 33, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rx + 24, cardY + 84);
    ctx.lineTo(rx + maxW - 24, cardY + 84);
    ctx.stroke();

    // Address
    ctx.fillStyle = "#5C3A21";
    ctx.font = "700 12px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("SHOWROOM ADDRESS", rx + 24, cardY + 112);

    ctx.fillStyle = "#2E261F";
    ctx.font = "600 17px 'Segoe UI', Arial, sans-serif";
    const addrLines = wrapLines(ctx, BUSINESS_DATA.fullAddress, maxW - 48);
    addrLines.slice(0, 3).forEach((line, idx) => {
      ctx.fillText(line, rx + 24, cardY + 140 + idx * 25);
    });

    return canvas;
  }

  function base64ToUint8Array(base64) {
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function buildPdfFromJpegDataUrl(dataUrl, imgW, imgH) {
    const base64 = dataUrl.split(",")[1];
    const imgBytes = base64ToUint8Array(base64);

    // A5 Landscape: 595 x 420 pt
    const pageW = 595;
    const pageH = 420;
    const enc = new TextEncoder();
    const parts = [];
    const offsets = [0];
    let byteLen = 0;

    const pushBytes = (u8) => {
      parts.push(u8);
      byteLen += u8.length;
    };
    const pushStr = (str) => pushBytes(enc.encode(str));

    pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

    offsets.push(byteLen);
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    offsets.push(byteLen);
    pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

    offsets.push(byteLen);
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] ` +
        `/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
    );

    offsets.push(byteLen);
    pushStr(
      `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
    );
    pushBytes(imgBytes);
    pushStr("\nendstream\nendobj\n");

    const drawW = pageW - 24;
    const drawH = (drawW * imgH) / imgW;
    const dx = 12;
    const dy = (pageH - drawH) / 2;
    const content = `q\n${drawW.toFixed(2)} 0 0 ${drawH.toFixed(2)} ${dx.toFixed(2)} ${dy.toFixed(2)} cm\n/Im0 Do\nQ\n`;
    offsets.push(byteLen);
    pushStr(`5 0 obj\n<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);

    const xrefOffset = byteLen;
    pushStr(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
    for (let i = 1; i < offsets.length; i++) {
      pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

    return new Blob(parts, { type: "application/pdf" });
  }

  async function handleDownloadPng(noteEl) {
    try {
      if (noteEl) {
        noteEl.textContent = "Generating high-resolution PNG business card...";
        noteEl.hidden = false;
      }
      const canvas = await renderVisitingCardCanvas();
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (blob) {
        triggerDownloadBlob(blob, "STAR-PLY-HOME-Digital-Card.png");
      } else {
        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = "STAR-PLY-HOME-Digital-Card.png";
        a.click();
      }
      if (noteEl) noteEl.textContent = "PNG business card downloaded.";
      showToast("Downloaded STAR PLY HOME card (PNG)");
    } catch (_) {
      if (noteEl) noteEl.textContent = "Unable to generate PNG in this browser context.";
      showToast("PNG download unavailable here.");
    }
  }

  async function handleDownloadPdf(noteEl) {
    try {
      if (noteEl) {
        noteEl.textContent = "Preparing print-ready PDF card...";
        noteEl.hidden = false;
      }
      const canvas = await renderVisitingCardCanvas();
      const jpgUrl = canvas.toDataURL("image/jpeg", 0.94);
      const pdfBlob = buildPdfFromJpegDataUrl(jpgUrl, canvas.width, canvas.height);
      triggerDownloadBlob(pdfBlob, "STAR-PLY-HOME-Digital-Card.pdf");
      if (noteEl) noteEl.textContent = "Print-ready PDF card downloaded.";
      showToast("Downloaded STAR PLY HOME card (PDF)");
    } catch (_) {
      if (noteEl) noteEl.textContent = "Unable to generate PDF in this browser context.";
      showToast("PDF download unavailable here.");
    }
  }

  function handleSaveVcf(noteEl) {
    const vcfLines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:STAR PLY HOME",
      "ORG:STAR PLY HOME",
      "TITLE:Plywood, Hardware, Interiors & Bathware",
      "TEL;TYPE=CELL,VOICE:+918923305337",
      "TEL;TYPE=WORK,VOICE:0135-2738788",
      "ADR;TYPE=WORK:;;Shop No. 6, Joselin Complex, Near Anjali Dairy, Doon Vihar Colony, Jakhan;Dehradun;Uttarakhand;;India",
      "URL:" + getCanonicalProfileUrl(),
      "NOTE:Plywood | Block Board | Teak Ply | Hardware | Paints | Electrical Items | Modular Kitchen | Flash Doors | Sanitary Items | Bath Fittings",
      "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([vcfLines], { type: "text/vcard;charset=utf-8" });
    triggerDownloadBlob(blob, "STAR-PLY-HOME.vcf");
    if (noteEl) {
      noteEl.textContent = "Contact VCF saved with Mobile (+91 89233 05337) & Landline (0135-2738788).";
      noteEl.hidden = false;
    }
    showToast("Saved STAR PLY HOME contact (VCF)");
  }

  /* ========================================================================
     UI RENDERERS & INTERACTIONS
     ======================================================================== */
  function renderCategories() {
    const grid = $("#categoriesGrid");
    const select = $("#enquiryCategory");
    const footerList = $("#footerCategoriesList");

    if (grid) {
      grid.innerHTML = "";
      CATEGORIES.forEach((cat, idx) => {
        const card = document.createElement("article");
        card.className = "category-card reveal";

        const media = document.createElement("div");
        media.className = "category-card__media";

        const num = document.createElement("span");
        num.className = "category-card__num";
        num.textContent = String(idx + 1).padStart(2, "0");

        const pic = createResponsivePicture(cat.image, `${cat.title} showcase at STAR PLY HOME`, {
          className: "category-card__img",
          eager: idx < 2 || idx === CATEGORIES.length - 1,
          sizes: "(max-width: 767px) 76vw, (max-width: 1023px) 46vw, 380px"
        });

        media.append(pic, num);

        const body = document.createElement("div");
        body.className = "category-card__body";

        const title = document.createElement("h3");
        title.className = "category-card__title";
        title.textContent = cat.title;

        const desc = document.createElement("p");
        desc.className = "category-card__desc";
        desc.textContent = cat.desc;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "category-card__btn";
        btn.innerHTML =
          '<span>Enquire on WhatsApp</span>' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
        btn.addEventListener("click", () => openEnquiryModal(cat.title));

        body.append(title, desc, btn);
        card.append(media, body);
        grid.appendChild(card);
      });
    }

    if (select) {
      CATEGORIES.forEach((cat) => {
        const opt = document.createElement("option");
        opt.value = cat.title;
        opt.textContent = cat.title;
        select.appendChild(opt);
      });
    }

    if (footerList) {
      footerList.innerHTML = "";
      CATEGORIES.forEach((cat, idx) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#categories";
        a.textContent = cat.title;
        a.dataset.catIndex = String(idx);
        li.appendChild(a);
        footerList.appendChild(li);
      });
    }
  }

  /* ========================================================================
     MOBILE PRODUCT CATEGORIES CAROUSEL (< 768px ONLY)
     ======================================================================== */
  function initCategoriesCarousel() {
    const grid = $("#categoriesGrid");
    const dotsWrap = $("#categoriesDots");
    const prevBtn = $("#categoriesPrevBtn");
    const nextBtn = $("#categoriesNextBtn");
    if (!grid || !dotsWrap) return;

    const cards = $$(".category-card", grid);
    const n = cards.length;
    if (!n) return;

    let activeIdx = 0;
    let autoplayTimer = null;
    let userPaused = false;
    const dotEls = [];

    const syncCategoriesCarousel = () => {
      const prevIdx = (activeIdx - 1 + n) % n;
      const nextIdx = (activeIdx + 1) % n;

      cards.forEach((card, i) => {
        card.classList.remove("is-center", "is-prev", "is-next", "is-hidden");
        if (i === activeIdx) card.classList.add("is-center");
        else if (i === prevIdx) card.classList.add("is-prev");
        else if (i === nextIdx) card.classList.add("is-next");
        else card.classList.add("is-hidden");
      });

      dotEls.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === activeIdx);
        dot.setAttribute("aria-selected", i === activeIdx ? "true" : "false");
      });
    };

    const stepCategories = (delta) => {
      activeIdx = (activeIdx + delta + n) % n;
      syncCategoriesCarousel();
    };

    const pauseAutoplay = () => {
      userPaused = true;
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    dotsWrap.innerHTML = "";
    cards.forEach((card, idx) => {
      card.addEventListener("click", (e) => {
        if (window.innerWidth >= 768) return;
        if (idx !== activeIdx) {
          e.preventDefault();
          e.stopPropagation();
          pauseAutoplay();
          activeIdx = idx;
          syncCategoriesCarousel();
        } else {
          pauseAutoplay();
        }
      });

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "categories-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `View ${CATEGORIES[idx].title}`);
      dot.addEventListener("click", () => {
        pauseAutoplay();
        activeIdx = idx;
        syncCategoriesCarousel();
      });
      dotsWrap.appendChild(dot);
      dotEls.push(dot);
    });

    prevBtn?.addEventListener("click", () => {
      pauseAutoplay();
      stepCategories(-1);
    });

    nextBtn?.addEventListener("click", () => {
      pauseAutoplay();
      stepCategories(1);
    });

    let touchStartX = 0;
    grid.addEventListener(
      "touchstart",
      (e) => {
        if (window.innerWidth >= 768) return;
        pauseAutoplay();
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    grid.addEventListener(
      "touchend",
      (e) => {
        if (window.innerWidth >= 768) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 38) stepCategories(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );

    const startAutoplay = () => {
      if (userPaused || autoplayTimer) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      autoplayTimer = setInterval(() => {
        if (window.innerWidth >= 768 || userPaused) return;
        if (document.body.classList.contains("modal-open")) return;
        stepCategories(1);
      }, 4500);
    };

    syncCategoriesCarousel();
    startAutoplay();

    // Sync mobile carousel when a category link is tapped in the footer
    $("#footerCategoriesList")?.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-cat-index]");
      if (!link) return;
      const idx = parseInt(link.dataset.catIndex, 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < n) {
        pauseAutoplay();
        activeIdx = idx;
        syncCategoriesCarousel();
      }
    });
  }

  /* ========================================================================
     GALLERY CAROUSEL & FULLSCREEN LIGHTBOX
     ======================================================================== */
  let galleryIdx = 0;
  let lightboxOpen = false;
  let slideEls = [];
  let dotEls = [];
  let lbDotEls = [];

  function syncGalleryViews() {
    const n = GALLERY_ITEMS.length;
    const prevIdx = (galleryIdx - 1 + n) % n;
    const nextIdx = (galleryIdx + 1) % n;

    slideEls.forEach((el, i) => {
      el.classList.remove("is-center", "is-prev", "is-next", "is-hidden");
      if (i === galleryIdx) el.classList.add("is-center");
      else if (i === prevIdx) el.classList.add("is-prev");
      else if (i === nextIdx) el.classList.add("is-next");
      else el.classList.add("is-hidden");
    });

    dotEls.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === galleryIdx);
      dot.setAttribute("aria-current", i === galleryIdx ? "true" : "false");
    });

    if (lightboxOpen) updateLightboxContent();
  }

  function stepGallery(delta) {
    const n = GALLERY_ITEMS.length;
    galleryIdx = (galleryIdx + delta + n) % n;
    syncGalleryViews();
  }

  function updateLightboxContent() {
    const item = GALLERY_ITEMS[galleryIdx];
    const counter = $("#lightboxCounter");
    const cat = $("#lightboxCategory");
    const img = $("#lightboxImg");
    const title = $("#lightboxTitle");
    const caption = $("#lightboxCaption");

    if (counter) counter.textContent = `${galleryIdx + 1} / ${GALLERY_ITEMS.length}`;
    if (cat) cat.textContent = item.category;
    if (img) {
      img.src = item.image;
      img.alt = item.title;
    }
    if (title) title.textContent = item.title;
    if (caption) caption.textContent = item.caption;

    lbDotEls.forEach((d, i) => {
      d.classList.toggle("is-active", i === galleryIdx);
    });
  }

  function openLightbox(index) {
    const lb = $("#galleryLightbox");
    if (!lb) return;
    if (typeof index === "number") {
      galleryIdx = ((index % GALLERY_ITEMS.length) + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    }
    lightboxOpen = true;
    lb.hidden = false;
    document.body.classList.add("modal-open");
    syncGalleryViews();
    updateLightboxContent();
    $("#lightboxCloseBtn")?.focus();
  }

  function closeLightbox() {
    const lb = $("#galleryLightbox");
    if (!lb || !lightboxOpen) return;
    lightboxOpen = false;
    lb.hidden = true;
    if ($("#enquiryModal")?.hidden && $("#shareModal")?.hidden) {
      document.body.classList.remove("modal-open");
    }
  }

  function initGallery() {
    const stage = $("#galleryStage");
    const dotsWrap = $("#galleryDots");
    const lbDotsWrap = $("#lightboxDots");

    if (stage && dotsWrap) {
      stage.innerHTML = "";
      dotsWrap.innerHTML = "";
      slideEls = [];
      dotEls = [];

      GALLERY_ITEMS.forEach((item, idx) => {
        const slide = document.createElement("figure");
        slide.className = "gallery-slide";
        slide.setAttribute("tabindex", "0");
        slide.setAttribute("aria-label", `${item.title}. Click to view fullscreen.`);

        const pic = createResponsivePicture(item.image, item.title, {
          className: "gallery-slide__img",
          eager: idx < 2 || idx === GALLERY_ITEMS.length - 1,
          sizes: "(max-width: 767px) 82vw, 470px"
        });

        const caption = document.createElement("figcaption");
        caption.className = "gallery-slide__caption";

        const tag = document.createElement("span");
        tag.className = "gallery-slide__tag";
        tag.textContent = item.category;

        const ttl = document.createElement("div");
        ttl.className = "gallery-slide__title";
        ttl.textContent = item.title;

        caption.append(tag, ttl);
        slide.append(pic, caption);

        slide.addEventListener("click", () => {
          if (idx === galleryIdx) {
            openLightbox(idx);
          } else {
            galleryIdx = idx;
            syncGalleryViews();
          }
        });
        slide.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(idx);
          }
        });

        stage.appendChild(slide);
        slideEls.push(slide);

        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "gallery-dot";
        dot.setAttribute("aria-label", `View slide ${idx + 1}: ${item.category}`);
        dot.addEventListener("click", () => {
          galleryIdx = idx;
          syncGalleryViews();
        });
        dotsWrap.appendChild(dot);
        dotEls.push(dot);
      });

      // Swipe support on gallery stage
      let touchStartX = 0;
      stage.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      stage.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) stepGallery(dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    if (lbDotsWrap) {
      lbDotsWrap.innerHTML = "";
      lbDotEls = [];
      GALLERY_ITEMS.forEach((item, idx) => {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "lightbox__dot";
        d.setAttribute("aria-label", `Jump to image ${idx + 1}: ${item.category}`);
        d.addEventListener("click", () => {
          galleryIdx = idx;
          syncGalleryViews();
        });
        lbDotsWrap.appendChild(d);
        lbDotEls.push(d);
      });
    }

    syncGalleryViews();

    $("#galleryPrevBtn")?.addEventListener("click", () => stepGallery(-1));
    $("#galleryNextBtn")?.addEventListener("click", () => stepGallery(1));
    $("#galleryExploreBtn")?.addEventListener("click", () => openLightbox(galleryIdx));
    $("#lightboxPrevBtn")?.addEventListener("click", () => stepGallery(-1));
    $("#lightboxNextBtn")?.addEventListener("click", () => stepGallery(1));
    $("#lightboxCloseBtn")?.addEventListener("click", closeLightbox);

    const lb = $("#galleryLightbox");
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target === $(".lightbox__shell") || e.target === $(".lightbox__stage")) {
          closeLightbox();
        }
      });
      let lbStartX = 0;
      lb.addEventListener("touchstart", (e) => {
        lbStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      lb.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - lbStartX;
        if (Math.abs(dx) > 44) stepGallery(dx < 0 ? 1 : -1);
      }, { passive: true });
    }
  }

  /* ========================================================================
     MODALS (ENQUIRY & SHARE / DOWNLOAD CARD)
     ======================================================================== */
  function openEnquiryModal(preselectCategory) {
    const modal = $("#enquiryModal");
    if (!modal) return;
    if (preselectCategory && $("#enquiryCategory")) {
      $("#enquiryCategory").value = preselectCategory;
    }
    $("#customerNameError") && ($("#customerNameError").hidden = true);
    $("#customerPhoneError") && ($("#customerPhoneError").hidden = true);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $("#customerName")?.focus();
  }

  function closeEnquiryModal() {
    const modal = $("#enquiryModal");
    if (!modal) return;
    modal.hidden = true;
    if (!lightboxOpen && $("#shareModal")?.hidden) {
      document.body.classList.remove("modal-open");
    }
  }

  function setShareView(view) {
    const home = $("#shareHomeView");
    const shareV = $("#shareOptionsView");
    const dlV = $("#downloadOptionsView");
    const backBtn = $("#shareBackBtn");
    const title = $("#shareModalTitle");
    const subtitle = $("#shareModalSubtitle");

    if (!home || !shareV || !dlV) return;

    home.hidden = view !== "home";
    shareV.hidden = view !== "share";
    dlV.hidden = view !== "download";

    if (backBtn) backBtn.hidden = view === "home";

    if (title && subtitle) {
      if (view === "home") {
        title.textContent = "Your Business Card";
        subtitle.textContent = "Share STAR PLY HOME or download as PNG, PDF, or VCF.";
      } else if (view === "share") {
        title.textContent = "Share Business Card";
        subtitle.textContent = "Send STAR PLY HOME contact details via WhatsApp or link.";
      } else {
        title.textContent = "Download Card";
        subtitle.textContent = "Save a high-resolution visiting card or contact VCF.";
      }
    }
  }

  function openShareModal(initialView) {
    const modal = $("#shareModal");
    if (!modal) return;
    setShareView(initialView || "home");
    if ($("#shareStatusNote")) $("#shareStatusNote").hidden = true;
    if ($("#downloadStatusNote")) $("#downloadStatusNote").hidden = true;
    if ($("#sharePhoneError")) $("#sharePhoneError").hidden = true;
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeShareModal() {
    const modal = $("#shareModal");
    if (!modal) return;
    modal.hidden = true;
    if (!lightboxOpen && $("#enquiryModal")?.hidden) {
      document.body.classList.remove("modal-open");
    }
  }

  function buildShareMessageText() {
    return (
      `*${BUSINESS_DATA.name}*\n` +
      `Plywood | Block Board | Teak Ply | Hardware | Paints | Electrical Items | Modular Kitchen | Flash Doors | Sanitary Items | Bath Fittings\n\n` +
      `Phone: ${BUSINESS_DATA.landline} | ${BUSINESS_DATA.mobileDisplay}\n` +
      `Address: ${BUSINESS_DATA.fullAddress}\n\n` +
      `Digital Card: ${getCanonicalProfileUrl()}`
    );
  }

  function initModals() {
    // Enquiry triggers
    ["#heroEnquiryBtn", "#menuEnquiryBtn", "#aboutEnquiryBtn", "#footerWaBtn", "#floatingWaBtn"].forEach((sel) => {
      $(sel)?.addEventListener("click", () => {
        closeMobileMenu();
        openEnquiryModal();
      });
    });

    $("#contactWaBtn")?.addEventListener("click", (e) => {
      e.preventDefault();
      openEnquiryModal();
    });

    $("#closeEnquiryModalBtn")?.addEventListener("click", closeEnquiryModal);
    $("#enquiryModal")?.addEventListener("click", (e) => {
      if (e.target === $("#enquiryModal")) closeEnquiryModal();
    });

    $("#enquiryForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = $("#customerName");
      const phoneInput = $("#customerPhone");
      const catInput = $("#enquiryCategory");
      const notesInput = $("#enquiryNotes");
      const nameErr = $("#customerNameError");
      const phoneErr = $("#customerPhoneError");

      const name = String(nameInput?.value || "").trim();
      const phone = sanitizeTenDigitPhone(phoneInput?.value || "");

      let valid = true;
      if (name.length < 2) {
        if (nameErr) nameErr.hidden = false;
        valid = false;
      } else if (nameErr) {
        nameErr.hidden = true;
      }

      if (!/^\d{10}$/.test(phone)) {
        if (phoneErr) phoneErr.hidden = false;
        valid = false;
      } else if (phoneErr) {
        phoneErr.hidden = true;
      }

      if (!valid) return;

      const category = String(catInput?.value || "").trim() || "General Requirement";
      const notes = String(notesInput?.value || "").trim();

      const msgLines = [
        `*Enquiry for ${BUSINESS_DATA.name}*`,
        `Name: ${name}`,
        `Mobile: +91 ${phone}`,
        `Category: ${category}`
      ];
      if (notes) msgLines.push(`Requirement: ${notes}`);
      msgLines.push("", `Location: ${BUSINESS_DATA.fullAddress}`);

      const waUrl = `https://wa.me/${BUSINESS_DATA.whatsappIntl}?text=${encodeURIComponent(msgLines.join("\n"))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      closeEnquiryModal();
      showToast("Opening WhatsApp enquiry...");
    });

    // Share / Download Modal triggers
    ["#heroShareCardBtn", "#menuShareBtn", "#openShareModalBtn"].forEach((sel) => {
      $(sel)?.addEventListener("click", () => {
        closeMobileMenu();
        openShareModal("home");
      });
    });

    $("#closeShareModalBtn")?.addEventListener("click", closeShareModal);
    $("#shareModal")?.addEventListener("click", (e) => {
      if (e.target === $("#shareModal")) closeShareModal();
    });
    $("#shareBackBtn")?.addEventListener("click", () => setShareView("home"));
    $("#goToShareViewBtn")?.addEventListener("click", () => setShareView("share"));
    $("#goToDownloadViewBtn")?.addEventListener("click", () => setShareView("download"));

    const shareNote = $("#shareStatusNote");
    const dlNote = $("#downloadStatusNote");

    $("#shareWaBtn")?.addEventListener("click", () => {
      const url = `https://wa.me/?text=${encodeURIComponent(buildShareMessageText())}`;
      window.open(url, "_blank", "noopener,noreferrer");
      if (shareNote) {
        shareNote.textContent = "Opened WhatsApp share dialog.";
        shareNote.hidden = false;
      }
    });

    $("#nativeShareBtn")?.addEventListener("click", async () => {
      const shareData = {
        title: `${BUSINESS_DATA.name} — Digital Business Card`,
        text: `${BUSINESS_DATA.name} (${BUSINESS_DATA.mobileDisplay}) — ${BUSINESS_DATA.fullAddress}`,
        url: getCanonicalProfileUrl()
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          if (shareNote) {
            shareNote.textContent = "Shared via device share sheet.";
            shareNote.hidden = false;
          }
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      await copyText(getCanonicalProfileUrl(), "Device share unsupported — link copied instead.");
      if (shareNote) {
        shareNote.textContent = "Link copied (native share unavailable in this browser).";
        shareNote.hidden = false;
      }
    });

    $("#copyLinkBtn")?.addEventListener("click", async () => {
      const ok = await copyText(getCanonicalProfileUrl(), "Card link copied to clipboard!");
      if (shareNote && ok) {
        shareNote.textContent = "Profile URL copied to clipboard.";
        shareNote.hidden = false;
      }
    });

    $("#shareDirectBtn")?.addEventListener("click", () => {
      const phoneInput = $("#sharePhone");
      const phoneErr = $("#sharePhoneError");
      const digits = sanitizeTenDigitPhone(phoneInput?.value || "");
      if (!/^\d{10}$/.test(digits)) {
        if (phoneErr) phoneErr.hidden = false;
        return;
      }
      if (phoneErr) phoneErr.hidden = true;
      const waUrl = `https://wa.me/91${digits}?text=${encodeURIComponent(buildShareMessageText())}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      if (shareNote) {
        shareNote.textContent = `Opened WhatsApp chat for +91 ${digits}.`;
        shareNote.hidden = false;
      }
    });

    $("#downloadPngBtn")?.addEventListener("click", () => handleDownloadPng(dlNote));
    $("#downloadPdfBtn")?.addEventListener("click", () => handleDownloadPdf(dlNote));
    $("#modalVcfBtn")?.addEventListener("click", () => handleSaveVcf(dlNote));

    // Quick export buttons in Contact Card Preview section
    $("#quickPngBtn")?.addEventListener("click", () => handleDownloadPng());
    $("#quickPdfBtn")?.addEventListener("click", () => handleDownloadPdf());
    $("#saveVcfBtn")?.addEventListener("click", () => handleSaveVcf());
  }

  /* ========================================================================
     NAVIGATION, MAPS, COPY, LOADER & REVEAL
     ======================================================================== */
  function closeMobileMenu() {
    const menu = $("#mobileMenu");
    const toggle = $("#menuToggleBtn");
    if (menu && !menu.hidden) {
      menu.hidden = true;
      toggle?.setAttribute("aria-expanded", "false");
    }
  }

  function initNavigationAndUtility() {
    // Map hrefs
    ["#heroMapBtn", "#contactMapBtn", "#footerMapLink"].forEach((sel) => {
      const el = $(sel);
      if (el) el.href = BUSINESS_DATA.mapsUrl;
    });

    // Copy buttons
    $("#copyMobileBtn")?.addEventListener("click", () =>
      copyText(BUSINESS_DATA.mobile, "Copied mobile number: " + BUSINESS_DATA.mobile)
    );
    $("#copyLandlineBtn")?.addEventListener("click", () =>
      copyText(BUSINESS_DATA.landline, "Copied landline: " + BUSINESS_DATA.landline)
    );

    // Mobile hamburger menu
    const menuBtn = $("#menuToggleBtn");
    const menu = $("#mobileMenu");
    menuBtn?.addEventListener("click", () => {
      if (!menu) return;
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      menuBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    $$(".mobile-menu__links a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Scroll state (header glass + back to top + mobile floating dock reveal)
    const header = $("#siteHeader");
    const backTop = $("#backToTopBtn");
    const floatingDock = $(".floating-dock");
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (backTop) backTop.hidden = y < 320;
      if (floatingDock) floatingDock.classList.toggle("is-visible", y > 220);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Active desktop nav highlighting + reveal animations
    const navLinks = $$("#desktopNav .nav-link");
    const sections = ["home", "categories", "gallery", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-30% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));

      const revealEls = $$(".reveal");
      const revObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => revObserver.observe(el));
    } else {
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    }

    // Inline Live QR Canvas
    const inlineQr = $("#inlineQrCanvas");
    if (inlineQr) {
      drawQrToCanvas(inlineQr, getCanonicalProfileUrl(), {
        dark: "#142D25",
        light: "#FFFFFF",
        quiet: 2
      });
    }

    // Keyboard shortcuts (Escape / Left / Right)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (lightboxOpen) closeLightbox();
        else if ($("#enquiryModal") && !$("#enquiryModal").hidden) closeEnquiryModal();
        else if ($("#shareModal") && !$("#shareModal").hidden) closeShareModal();
        else closeMobileMenu();
      } else if (lightboxOpen) {
        if (e.key === "ArrowLeft") stepGallery(-1);
        else if (e.key === "ArrowRight") stepGallery(1);
      }
    });

    // Dismiss page loader immediately after DOM ready for fast FCP/LCP
    const dismissLoader = () => {
      const loader = $("#pageLoader");
      if (loader && !loader.classList.contains("is-done")) {
        loader.classList.add("is-done");
        setTimeout(() => {
          loader.hidden = true;
        }, 260);
      }
    };
    requestAnimationFrame(() => setTimeout(dismissLoader, 40));
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    renderCategories();
    initCategoriesCarousel();
    initGallery();
    initModals();
    initNavigationAndUtility();
  });
})();
