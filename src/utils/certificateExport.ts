import type { Language, TileItem } from '../types';

export interface CertificateRenderData {
  lang: Language;
  studentName: string;
  studentSchool: string;
  rankTitle: string;
  score: number;
  totalQuestions: number;
  dateText: string;
  showcaseTiles: TileItem[];
  completedStyleCount: number;
  completedPuzzleCount: number;
}

function drawEightPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke: string,
  lineWidth = 2
) {
  const half = size / 2;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';

  // İlk kare
  ctx.beginPath();
  ctx.rect(-half, -half, size, size);
  ctx.fill();
  ctx.stroke();

  // 45 derece döndürülmüş kare
  ctx.rotate(Math.PI / 4);
  ctx.beginPath();
  ctx.rect(-half, -half, size, size);
  ctx.fill();
  ctx.stroke();

  // Orta daire
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.22, 0, Math.PI * 2);
  ctx.fillStyle = '#fbf7ee';
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawWrappedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  lines.forEach((line, idx) => {
    ctx.fillText(line, cx, startY + idx * lineHeight);
  });

  return startY + lines.length * lineHeight;
}

export async function renderCertificateBlob(data: CertificateRenderData): Promise<Blob | null> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const W = 1600;
  const H = 1130;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cx = W / 2;

  // Parşömen zemin
  const bg = ctx.createRadialGradient(cx, H / 2, 120, cx, H / 2, W * 0.65);
  bg.addColorStop(0, '#fdfbf6');
  bg.addColorStop(0.65, '#f7f1e3');
  bg.addColorStop(1, '#ede3cf');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Dış Selçuklu kobalt/firuze çift çerçeve
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, W - 84, H - 84);

  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(56, 56, W - 112, H - 112);

  // İç yaldızlı çerçeve
  ctx.strokeStyle = '#b47b2b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(70, 70, W - 140, H - 140);

  // Dört köşeye 8 köşeli Selçuklu yıldızı süslemeleri
  const corners = [
    [94, 94],
    [W - 94, 94],
    [94, H - 94],
    [W - 94, H - 94],
  ];
  for (const [x, y] of corners) {
    drawEightPointStar(ctx, x, y, 28, '#0f766e', '#1e3a8a', 1.8);
  }

  // Üst merkez 8 köşeli yıldız amblemi
  drawEightPointStar(ctx, cx, 146, 56, '#0f766e', '#1e3a8a', 2.6);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Üst kurumsal alt başlık
  ctx.fillStyle = '#0f766e';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    data.lang === 'tr'
      ? 'KONYA KARATAY MEDRESESİ  •  13. YÜZYIL KUBADABAD MİRASI'
      : 'KONYA KARATAY MADRASA  •  13TH CENTURY KUBADABAD HERITAGE',
    cx,
    218
  );

  // Ana İcazetname Başlığı
  ctx.fillStyle = '#1c1917';
  ctx.font = '700 62px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    data.lang === 'tr' ? 'KÜLTÜR ELÇİSİ İCAZETNAMESİ' : 'CULTURAL AMBASSADOR CERTIFICATE',
    cx,
    282
  );

  // Dekoratif yaldızlı ayraç
  ctx.strokeStyle = '#b47b2b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 260, 326);
  ctx.lineTo(cx - 24, 326);
  ctx.moveTo(cx + 24, 326);
  ctx.lineTo(cx + 260, 326);
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, 326);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#b47b2b';
  ctx.fillRect(-6, -6, 12, 12);
  ctx.restore();

  // Hitap satırı
  ctx.fillStyle = '#57534e';
  ctx.font = '500 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    data.lang === 'tr'
      ? 'Bu icazetname, Kubadabad’ın konuşan yıldızlarını keşfeden'
      : 'This certificate is proudly awarded to',
    cx,
    376
  );

  // Öğrenci Ad Soyad
  const displayName =
    data.studentName.trim() || (data.lang === 'tr' ? 'Kültür Elçisi Adayı' : 'Cultural Ambassador');
  let nameFontSize = 68;
  ctx.font = `700 ${nameFontSize}px "Cormorant Garamond", Georgia, serif`;
  while (ctx.measureText(displayName).width > W - 260 && nameFontSize > 38) {
    nameFontSize -= 4;
    ctx.font = `700 ${nameFontSize}px "Cormorant Garamond", Georgia, serif`;
  }
  ctx.fillStyle = '#1e3a8a';
  ctx.fillText(displayName, cx, 448);

  // Ad altı ince çizgi
  const nameLineHalf = Math.min(340, Math.max(180, ctx.measureText(displayName).width / 2 + 24));
  ctx.strokeStyle = '#d6c7a8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - nameLineHalf, 488);
  ctx.lineTo(cx + nameLineHalf, 488);
  ctx.stroke();

  // İsteğe bağlı Okul / Sınıf bilgisi
  let nextY = 524;
  if (data.studentSchool.trim()) {
    ctx.fillStyle = '#57534e';
    ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(data.studentSchool.trim(), cx, nextY);
    nextY += 42;
  } else {
    nextY += 10;
  }

  // Unvan rozeti
  ctx.fillStyle = '#0f766e';
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`✦  ${data.rankTitle.toUpperCase()}  ✦`, cx, nextY);
  nextY += 44;

  // İcazet metni
  ctx.fillStyle = '#292524';
  ctx.font = '400 23px "Plus Jakarta Sans", system-ui, sans-serif';
  const bodyText =
    data.lang === 'tr'
      ? `Anadolu Selçuklu çini sanatının üslup, ikonografi ve yıldız kurgusunu başarıyla çözümleyerek bilgi yarışmasında ${data.totalQuestions} soruda ${data.score} doğru yanıt vermiş ve "${data.rankTitle}" unvanını taşımaya hak kazanmıştır.`
      : `For exploring the style, iconography, and star geometry of Anatolian Seljuk tile art, scoring ${data.score} out of ${data.totalQuestions} in the heritage quiz and earning the title of "${data.rankTitle}".`;

  const afterTextY = drawWrappedCenteredText(ctx, bodyText, cx, nextY, W - 320, 35);

  // Yıldız çini minyatür rozet şeridi
  const tilesToDraw = data.showcaseTiles.slice(0, 6);
  const loadedImages = await Promise.all(tilesToDraw.map((t) => loadImage(t.image)));
  const validImgs = loadedImages.filter((im): im is HTMLImageElement => im !== null);

  const iconRowY = Math.max(afterTextY + 46, 745);
  if (validImgs.length > 0) {
    const iconSize = 86;
    const gap = 24;
    const totalW = validImgs.length * iconSize + (validImgs.length - 1) * gap;
    let x = cx - totalW / 2;
    for (const img of validImgs) {
      ctx.drawImage(img, x, iconRowY - iconSize / 2, iconSize, iconSize);
      x += iconSize + gap;
    }
  }

  // Atölye özet satırı
  ctx.fillStyle = '#57534e';
  ctx.font = '600 17px "Plus Jakarta Sans", system-ui, sans-serif';
  const summaryText =
    data.lang === 'tr'
      ? `Bilgi Yarışması: ${data.score}/${data.totalQuestions}   •   Üslup İncelemesi: ${data.completedStyleCount}/4   •   Restorasyon: ${data.completedPuzzleCount} Eser`
      : `Heritage Quiz: ${data.score}/${data.totalQuestions}   •   Style Studies: ${data.completedStyleCount}/4   •   Restored Stars: ${data.completedPuzzleCount}`;
  ctx.fillText(summaryText, cx, 845);

  // Alt bilgi: Sol Tarih | Orta Selçuklu Mührü | Sağ Heybem Sanat İmzası
  const footerY = 965;

  // Sol: Tarih
  ctx.fillStyle = '#78716c';
  ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(data.lang === 'tr' ? 'VERİLİŞ TARİHİ' : 'DATE ISSUED', 330, footerY - 22);
  ctx.fillStyle = '#1c1917';
  ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(data.dateText, 330, footerY + 12);
  ctx.strokeStyle = '#c4b596';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(210, footerY + 34);
  ctx.lineTo(450, footerY + 34);
  ctx.stroke();

  // Orta: Dairesel İcazet Mührü
  ctx.save();
  ctx.translate(cx, footerY);
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 118, 110, 0.08)';
  ctx.fill();
  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 47, 0, Math.PI * 2);
  ctx.strokeStyle = '#b47b2b';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#0f766e';
  ctx.font = '500 13px "Poppins", system-ui, sans-serif';
  ctx.fillText('heybem sanat', 0, -14);
  ctx.fillStyle = '#1e3a8a';
  ctx.font = '700 15px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(data.lang === 'tr' ? 'İCAZET MÜHRÜ' : 'OFFICIAL SEAL', 0, 6);
  ctx.fillStyle = '#b47b2b';
  ctx.font = '600 12px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('KUBADABAD', 0, 24);
  ctx.restore();

  // Sağ: Program İmzası (heybem sanat logosu)
  ctx.fillStyle = '#78716c';
  ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    data.lang === 'tr' ? 'DİJİTAL KÜLTÜR ATÖLYESİ' : 'DIGITAL HERITAGE STUDIO',
    W - 330,
    footerY - 22
  );
  const logoImg = await loadImage('/images/heybem-sanat-logo.png');
  if (logoImg) {
    const logoH = 28;
    const logoW = (logoImg.width / logoImg.height) * logoH;
    ctx.drawImage(logoImg, W - 330 - logoW / 2, footerY + 12 - logoH / 2, logoW, logoH);
  } else {
    ctx.fillStyle = '#1c1917';
    ctx.font = '400 24px "Poppins", system-ui, sans-serif';
    ctx.fillText('heybem sanat', W - 330, footerY + 12);
  }
  ctx.strokeStyle = '#c4b596';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W - 450, footerY + 34);
  ctx.lineTo(W - 210, footerY + 34);
  ctx.stroke();

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
  });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
