const zlib = require('zlib');

/**
 * A PNG with a palette of at most 256 colours, about a third of the size of the browser's own screenshot
 * (the soft light on the drawings gives thousands of colours). `rgba`: the pixels, four bytes each.
 */
module.exports = function paletPng(rgba, width, height) {
  const count = new Map();
  for (let i = 0; i < rgba.length; i += 4) {
    const key = rgba[i + 3] ? ((rgba[i] << 24) | (rgba[i + 1] << 16) | (rgba[i + 2] << 8) | rgba[i + 3]) >>> 0 : 0;
    count.set(key, (count.get(key) ?? 0) + 1);
  }
  const split = (key) => [key >>> 24, (key >>> 16) & 255, (key >>> 8) & 255, key & 255];
  // Median cut: the box with the most spread, weighed by its pixels, is cut in two until there are 256.
  const box = (list) => {
    let best = [0, -1];
    let n = 0;
    for (const c of list) n += c.n;
    for (let k = 0; k < 4; k++) {
      let mean = 0;
      for (const c of list) mean += c.v[k] * c.n;
      mean /= n;
      let spread = 0;
      for (const c of list) spread += (c.v[k] - mean) ** 2 * c.n;
      if (spread > best[1]) best = [k, spread];
    }
    return { list, n, axis: best[0], spread: best[1] };
  };
  const boxes = [box([...count].map(([key, n]) => ({ key, n, v: split(key) })))];
  while (boxes.length < 256) {
    boxes.sort((a, b) => b.spread - a.spread);
    const { list, n, axis, spread } = boxes[0];
    if (!spread) break;
    boxes.shift();
    list.sort((a, b) => a.v[axis] - b.v[axis]);
    let at = 0;
    for (let sum = 0; at < list.length - 1 && sum + list[at].n / 2 < n / 2; at++) sum += list[at].n;
    at = Math.max(1, at);
    boxes.push(box(list.slice(0, at)), box(list.slice(at)));
  }
  // The colours with transparency first, so the tRNS chunk is short
  const colours = boxes.map(({ list, n }) => ({ list, v: [0, 1, 2, 3].map((k) => Math.round(list.reduce((s, c) => s + c.v[k] * c.n, 0) / n)) })).sort((a, b) => a.v[3] - b.v[3]);
  const index = new Map();
  colours.forEach(({ list }, i) => list.forEach((c) => index.set(c.key, i)));
  const raw = Buffer.alloc((width + 1) * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 4;
    raw[y * (width + 1) + 1 + x] = index.get(rgba[i + 3] ? ((rgba[i] << 24) | (rgba[i + 1] << 16) | (rgba[i + 2] << 8) | rgba[i + 3]) >>> 0 : 0);
  }
  const chunk = (type, data) => {
    const out = Buffer.alloc(data.length + 12);
    out.writeUInt32BE(data.length, 0);
    out.write(type, 4, 'latin1');
    data.copy(out, 8);
    out.writeUInt32BE(zlib.crc32(out.subarray(4, data.length + 8)), data.length + 8);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head.set([8, 3, 0, 0, 0], 8);
  const clear = colours.filter((c) => c.v[3] < 255).map((c) => c.v[3]);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('PLTE', Buffer.from(colours.flatMap((c) => c.v.slice(0, 3)))),
    ...(clear.length ? [chunk('tRNS', Buffer.from(clear))] : []), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
};

/** The same from the browser's own PNG, its pixels read in a page. */
module.exports.klein = async (page, png) => {
  const { data, width, height } = await page.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const px = ctx.getImageData(0, 0, img.width, img.height).data;
    let text = '';
    for (let i = 0; i < px.length; i += 8192) text += String.fromCharCode(...px.subarray(i, i + 8192));
    return { data: btoa(text), width: img.width, height: img.height };
  }, `data:image/png;base64,${png.toString('base64')}`);
  return module.exports(Buffer.from(data, 'base64'), width, height);
};
