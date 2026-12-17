import React, { useState } from 'react';
import {
  Accessibility,
  BookOpen,
  Check,
  ClipboardCheck,
  Clock,
  FileText,
  HeartHandshake,
  Printer,
  Share2,
  Target,
} from 'lucide-react';
import type { Language } from '../types';

interface TeacherGuideProps {
  lang: Language;
  highContrast: boolean;
}

export const TeacherGuide: React.FC<TeacherGuideProps> = ({ lang, highContrast }) => {
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      setLinkCopied(false);
    }
  };

  // KORUNAN ÜST BÖLÜM: MEB Ortaokul (5–8. Sınıf) Öğrenme Alanları ve Disiplinlerarası Bağlantılar
  const curriculumAreas = [
    {
      title: { tr: 'Kültürel Miras', en: 'Cultural Heritage' },
      desc: {
        tr: 'Anadolu Selçuklu çini sanatını, Kubadabad Sarayı’nı ve Konya Karatay Medresesi Çini Eserler Müzesi’ni tanıma; geleneksel motifleri taklit etmeden kültürel bağlamıyla kavrama ve koruma bilinci geliştirme.',
        en: 'Recognizing Anatolian Seljuk tile art, Kubadabad Palace, and Konya Karatay Museum; appreciating traditional motifs in their historical context and developing heritage stewardship.',
      },
    },
    {
      title: { tr: 'Görsel İletişim ve Biçimlendirme', en: 'Visual Communication & Shaping' },
      desc: {
        tr: 'Doğadaki canlı ve nesnelerin sanatçı eliyle sadeleştirilmesini (stilizasyon/üsluplaştırma) kavrama; seçilen şablonu bez çanta üzerindeki 8 köşeli yıldız formuna dengeli biçimde aktarıp kumaş boyasıyla renklendirme.',
        en: 'Understanding artistic stylization of natural forms; transferring a chosen motif onto the 8-pointed star frame of a canvas tote bag with balanced composition and fabric painting.',
      },
    },
    {
      title: { tr: 'Sanat Eleştirisi ve Estetik', en: 'Art Criticism & Aesthetics' },
      desc: {
        tr: 'Çini üzerindeki figürleri betimleme, simetri ve hareket ilişkilerini çözümleme, sembolik anlamları (ikonografi) yorumlama ve sınıf arkadaşlarının tasarladığı bez çantaları estetik ölçütlerle değerlendirme.',
        en: 'Describing tile figures, analyzing symmetry and motion, interpreting iconography, and evaluating classmates’ finished tote bags using aesthetic criteria.',
      },
    },
  ];

  const interdisciplinary = [
    {
      subject: { tr: 'Matematik', en: 'Mathematics' },
      text: {
        tr: 'İki karenin 45° döndürülmesiyle oluşan 8 köşeli yıldız geometrisi ve eksensel simetri.',
        en: '8-pointed star geometry formed by two rotated squares (45°) and axial symmetry.',
      },
    },
    {
      subject: { tr: 'Fen Bilimleri / Çevre', en: 'Science & Sustainability' },
      text: {
        tr: 'Tek kullanımlık plastik poşetler yerine yeniden kullanılabilir bez çanta kullanımının çevre koruma ve atık azaltımındaki rolü.',
        en: 'The role of reusable canvas tote bags over single-use plastic in environmental protection and waste reduction.',
      },
    },
    {
      subject: { tr: 'Sosyal Bilgiler', en: 'Social Studies' },
      text: {
        tr: 'Anadolu Selçuklu Devleti, Sultan I. Alâeddin Keykubad, Kubadabad Sarayı ve müze kültürü.',
        en: 'Anatolian Seljuk State, Sultan Alaeddin Keykubad I, Kubadabad Palace, and museum culture.',
      },
    },
    {
      subject: { tr: 'Türkçe', en: 'Language Arts' },
      text: {
        tr: 'Görsel okumadan yola çıkarak eserin ağzından yaratıcı anlatım ve sözlü sunum becerisi.',
        en: 'Creative first-person storytelling and oral presentation inspired by visual reading.',
      },
    },
  ];

  const intangiblePillars = [
    {
      title: {
        tr: 'Somut Eserden Somut Olmayan Tarihe',
        en: 'From Tangible Artifact to Intangible History',
      },
      desc: {
        tr: 'Kubadabad Sarayı çinileri müzede sergilenen somut nesnelerdir; ancak bu figürlerin taşıdığı 13. yüzyıl dünya görüşü, sözlü anlatı hafızası ve simgesel düşünce biçimi somut olmayan tarihî mirasımızı oluşturur. Öğrenciler çinileri yalnızca bir süsleme değil, birincil tarihî ve kültürel bellek kaynağı olarak okur.',
        en: 'Kubadabad tiles are tangible museum artifacts, while the 13th-century worldview, oral memory, and symbolic language encoded within them form our intangible historical heritage. Students read the tiles as primary cultural-historical memory sources.',
      },
    },
    {
      title: {
        tr: 'Değerler Eğitimi ve MEB Kök Değerleri',
        en: 'Values Education & MEB Root Values',
      },
      desc: {
        tr: 'Her yıldız çini; adalet ve vatanseverlik (Çift Başlı Kartal), öz denetim ve sorumluluk (Tasmalı Pars), saygı ve çevre bilinci (Hayat Ağacı, Balıklar), dostluk ve sadakat (Av Köpeği, Koşan At), dürüstlük ve düzen (İnsan Yüzlü Güneş), sabır ve bilgelik (Kanatlı Sfenks, Cennet Kuşu) gibi kök değerlerle somut bağ kurar.',
        en: 'Each star tile connects directly to core human values—justice, self-control, responsibility, environmental respect, friendship, loyalty, honesty, patience, and wisdom—turning history into living character education.',
      },
    },
    {
      title: {
        tr: 'Akran Öğretimi ve Yaşayan Miras (Heybe)',
        en: 'Peer Teaching & Living Heritage (Heybe)',
      },
      desc: {
        tr: 'UNESCO 2003 Somut Olmayan Kültürel Miras Sözleşmesi’nin “kuşaktan kuşağa aktarım” ilkesiyle uyumlu olarak öğrenciler öğrendikleri tarihî hafızayı akranlarına aktarır; QR kodlu bez çanta (“Heybe”) ile 800 yıllık kültürel belleği günlük yaşamda görünür ve sürdürülebilir kılar.',
        en: 'Aligned with UNESCO’s 2003 Intangible Cultural Heritage transmission principle, students pass living cultural memory to peers and carry it into everyday life through QR-coded reusable tote bags.',
      },
    },
  ];

  // 1. BÖLÜM: DERSİN KÜNYESİ
  const lessonMeta = [
    {
      label: { tr: 'Dersin Adı', en: 'Course Name' },
      value: { tr: 'Görsel Sanatlar', en: 'Visual Arts' },
    },
    {
      label: { tr: 'Tema / Konu', en: 'Theme / Topic' },
      value: {
        tr: 'Kültürel Miras ve Geleneksel Türk Sanatları – Kubadabad Sarayı Çinileriyle Bez Çanta Tasarımı',
        en: 'Cultural Heritage & Traditional Turkish Arts – Tote Bag Design with Kubadabad Palace Tiles',
      },
    },
    {
      label: { tr: 'Süre', en: 'Duration' },
      value: { tr: '3 Ders Saati (40 + 40 + 40 Dakika)', en: '3 Class Periods (40 + 40 + 40 Minutes)' },
    },
    {
      label: { tr: 'Öğretim Yöntem ve Teknikleri', en: 'Teaching Methods & Techniques' },
      value: {
        tr: 'Akran Öğrenimi, Soru-Cevap, Gösterip Yaptırma, Dijital Sergi ve Tasarım Kataloğu İncelemesi, Uygulamalı Sanat Çalışması',
        en: 'Peer Learning, Q&A, Demonstration, Digital Exhibition & Design Catalog Review, Hands-On Art Workshop',
      },
    },
    {
      label: { tr: 'Dijital Eğitim Platformu', en: 'Digital Learning Platform' },
      value: {
        tr: 'https://heybem-sanat.vercel.app/ (İçerisinde Yıldızlı Sergi bölümü yer almaktadır.)',
        en: 'https://heybem-sanat.vercel.app/ (Includes the interactive Star Exhibition section.)',
      },
    },
    {
      label: { tr: 'Araç-Gereçler (Teorik & İlham)', en: 'Materials (Theory & Inspiration)' },
      value: {
        tr: 'Akıllı tahta/projeksiyon, internet bağlantısı, Kubadabad Sarayı ve çini görselleri, Akran Öğreticilerin Hazırladığı Modern Çini Motifi Tasarım Kataloğu (Kubadabad çinilerinin minimalize edilmiş tasarım örnekleri)',
        en: 'Interactive whiteboard/projector, internet access, Kubadabad Palace & tile visuals, Peer-Instructors’ Modern Tile Motif Design Catalog (minimalized Kubadabad tile designs)',
      },
    },
    {
      label: { tr: 'Araç-Gereçler (Uygulama)', en: 'Materials (Hands-On Workshop)' },
      value: {
        tr: 'Ham bez çanta, kumaş boyası veya akrilik boya (turkuaz, kobalt mavisi, patlıcan moru, siyah), ince ve orta uçlu fırçalar, kurşun kalem, silgi, su kabı, palet, çanta içine koymak için koruyucu karton/mukavva',
        en: 'Raw canvas tote bag, fabric or acrylic paint (turquoise, cobalt blue, aubergine purple, black), fine & medium brushes, pencil, eraser, water cup, palette, protective cardboard insert',
      },
    },
  ];

  // 2. BÖLÜM: KAZANIMLAR VE HEDEFLER
  const objectives: Record<Language, string>[] = [
    {
      tr: 'Geleneksel Türk sanatlarından biri olan çini sanatını, ham maddesini (kil ve toprak) ve temel estetik özelliklerini tanır.',
      en: 'Recognizes traditional Turkish tile art, its raw material (clay and earth), and core aesthetic qualities.',
    },
    {
      tr: 'Anadolu Selçuklu dönemine ait Kubadabad Sarayı çinilerinin formunu (sekiz köşeli yıldız), baskın renklerini (turkuaz, kobalt mavisi, patlıcan moru) ve figüratif özelliklerini açıklar.',
      en: 'Explains the 8-pointed star form, dominant hues (turquoise, cobalt blue, aubergine purple), and figurative traits of Kubadabad Palace tiles.',
    },
    {
      tr: 'Çift başlı kartal, tavus kuşu ve hayat ağacı gibi motiflerin kültürel ve sembolik anlamlarını kavrar.',
      en: 'Understands the cultural and symbolic meanings of motifs such as the double-headed eagle, peacock, and tree of life.',
    },
    {
      tr: 'Dijital sergi platformunu (Yıldızlı Sergi) ve minimalize edilmiş Modern Çini Motifi Tasarım Kataloğu’nu inceleyerek geleneksel motifleri modern bir kullanım nesnesine (bez çanta) uyarlar.',
      en: 'Adapts traditional motifs onto a modern everyday item (canvas tote bag) by exploring the Star Exhibition and the Modern Tile Motif Design Catalog.',
    },
    {
      tr: 'Tek kullanımlık plastik poşetler yerine bez çanta kullanmanın çevre korumadaki önemini fark eder.',
      en: 'Recognizes the environmental importance of using reusable canvas tote bags instead of single-use plastic bags.',
    },
  ];

  return (
    <section className="space-y-10">
      {/* Üst Başlık ve Hızlı Araçlar */}
      <div
        className={`border-b pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4 ${
          highContrast ? 'border-yellow-800' : 'border-stone-300/70'
        }`}
      >
        <div>
          <span
            className={`text-xs uppercase tracking-[0.18em] font-semibold block mb-1 ${
              highContrast ? 'text-yellow-300' : 'text-teal-800'
            }`}
          >
            {lang === 'tr'
              ? 'Basamak V • Öğretmen Rehberi • Geçmişten Geleceğe Çini İzleri'
              : 'Step V • Teacher Guide • Tile Traces from Past to Future'}
          </span>
          <h2 className="text-3xl font-bold">
            {lang === 'tr'
              ? 'Ders Planı: Heybem Sanat (3 Ders Saatlik Uygulama)'
              : 'Lesson Plan: Heybem Sanat (3-Period Implementation)'}
          </h2>
          <p className="text-sm opacity-75 mt-1 max-w-3xl">
            {lang === 'tr'
              ? 'Akran öğretimi modeliyle veya sınıf/görsel sanatlar öğretmeni yönetiminde uygulanabilen 3 ders saatlik (40+40+40 dk) Kubadabad Sarayı çinileri ve bez çanta tasarım rehberi.'
              : 'A 3-period (40+40+40 min) Kubadabad Palace tiles and tote bag design lesson plan adaptable for peer-mentoring or teacher-led classes.'}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className={`px-3.5 py-2 rounded-lg border text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-1.5 ${
              highContrast
                ? 'border-yellow-400 text-yellow-300 hover:bg-yellow-400/15'
                : 'border-teal-800 bg-white text-teal-900 hover:bg-teal-50'
            }`}
          >
            {linkCopied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            {linkCopied
              ? lang === 'tr'
                ? 'Bağlantı Kopyalandı'
                : 'Link Copied'
              : lang === 'tr'
              ? 'Site Linkini Kopyala'
              : 'Copy Site Link'}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-1.5 ${
              highContrast
                ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                : 'bg-teal-800 text-white hover:bg-teal-900'
            }`}
          >
            <Printer className="w-4 h-4" />
            {lang === 'tr' ? 'Rehberi Yazdır / PDF' : 'Print / PDF Guide'}
          </button>
        </div>
      </div>

      {/* KORUNAN ÜST BÖLÜM: MEB ORTAOKUL (5–8. SINIF) ÖĞRENME ALANLARI VE DİSİPLİNLERARASI BAĞLANTILAR */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`} />
          <h3 className="text-2xl font-bold">
            {lang === 'tr'
              ? 'MEB Ortaokul (5–8. Sınıf) Öğrenme Alanları ile İlişkisi'
              : 'Alignment with Grades 5–8 Visual Arts Learning Areas'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {curriculumAreas.map((area) => (
            <div
              key={area.title.tr}
              className={`p-5 rounded-xl border space-y-2 ${
                highContrast ? 'bg-zinc-900 border-yellow-800' : 'bg-[#fcfaf5] border-[#e2dacb]'
              }`}
            >
              <h4
                className={`font-sans text-xs font-bold uppercase tracking-wider ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {area.title[lang]}
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed opacity-85">{area.desc[lang]}</p>
            </div>
          ))}
        </div>

        <div
          className={`p-5 rounded-xl border space-y-3 ${
            highContrast ? 'bg-zinc-900/80 border-yellow-800' : 'bg-[#efeae0]/70 border-[#dfd7c6]'
          }`}
        >
          <span
            className={`text-[0.6875rem] font-bold uppercase tracking-[0.16em] block ${
              highContrast ? 'text-yellow-300' : 'text-teal-800'
            }`}
          >
            {lang === 'tr' ? 'Disiplinlerarası Bağlantılar' : 'Interdisciplinary Connections'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
            {interdisciplinary.map((item) => (
              <div key={item.subject.tr} className="space-y-1">
                <div className="font-bold">{item.subject[lang]}</div>
                <p className="opacity-80 leading-relaxed text-xs">{item.text[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SOMUT OLMAYAN TARİH VE DEĞERLER EĞİTİMİ ÇERÇEVESİ */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <HeartHandshake
            className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`}
          />
          <h3 className="text-2xl font-bold">
            {lang === 'tr'
              ? 'Somut Olmayan Tarih ve Değerler Eğitimi Çerçevesi'
              : 'Intangible History & Values Education Framework'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {intangiblePillars.map((pillar) => (
            <div
              key={pillar.title.tr}
              className={`p-5 rounded-xl border-t-4 border space-y-2 ${
                highContrast
                  ? 'bg-zinc-900 border-yellow-800 border-t-yellow-400'
                  : 'bg-[#fcfaf5] border-[#e2dacb] border-t-teal-800'
              }`}
            >
              <h4
                className={`font-sans text-xs font-bold uppercase tracking-wider ${
                  highContrast ? 'text-yellow-300' : 'text-teal-800'
                }`}
              >
                {pillar.title[lang]}
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed opacity-85">{pillar.desc[lang]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 1. BÖLÜM: DERSİN KÜNYESİ */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <FileText className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`} />
          <h3 className="text-2xl font-bold">
            {lang === 'tr' ? '1. Bölüm: Dersin Künyesi' : 'Section 1: Lesson Profile'}
          </h3>
        </div>

        <div
          className={`rounded-xl border overflow-hidden ${
            highContrast ? 'bg-zinc-900 border-yellow-800' : 'bg-[#fcfaf5] border-[#e2dacb]'
          }`}
        >
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <tbody>
              {lessonMeta.map((row) => (
                <tr
                  key={row.label.tr}
                  className={`border-b last:border-b-0 ${
                    highContrast ? 'border-yellow-900/60' : 'border-[#e8e1d4]'
                  }`}
                >
                  <th
                    className={`p-3.5 sm:p-4 font-bold align-top w-1/3 sm:w-64 ${
                      highContrast
                        ? 'bg-zinc-950/60 text-yellow-300'
                        : 'bg-[#efeae0]/55 text-stone-900'
                    }`}
                  >
                    {row.label[lang]}
                  </th>
                  <td className="p-3.5 sm:p-4 leading-relaxed opacity-90">{row.value[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. BÖLÜM: KAZANIMLAR VE HEDEFLER */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`} />
          <h3 className="text-2xl font-bold">
            {lang === 'tr' ? '2. Bölüm: Kazanımlar ve Hedefler' : 'Section 2: Learning Outcomes'}
          </h3>
        </div>

        <div
          className={`p-5 sm:p-6 rounded-2xl border space-y-3 ${
            highContrast ? 'bg-zinc-900 border-yellow-800' : 'bg-[#fcfaf5] border-[#e2dacb]'
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold opacity-75">
            {lang === 'tr' ? 'Bu dersin sonunda öğrenciler;' : 'By the end of this lesson, students:'}
          </p>
          <ol className="space-y-2.5">
            {objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed">
                <span
                  className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                    highContrast
                      ? 'bg-yellow-400 text-black'
                      : 'bg-teal-800 text-white'
                  }`}
                >
                  {idx + 1}
                </span>
                <span>{obj[lang]}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* 3. BÖLÜM: DERSİN İŞLENİŞİ (3 DERS SAATİ) */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Clock className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`} />
          <h3 className="text-2xl font-bold">
            {lang === 'tr'
              ? '3. Bölüm: Dersin İşlenişi (3 Ders Saati)'
              : 'Section 3: Lesson Procedure (3 Periods)'}
          </h3>
        </div>

        {/* 1. DERS SAATİ */}
        <div
          className={`p-5 sm:p-6 rounded-2xl border space-y-5 ${
            highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#fcfaf5] border-[#e2dacb]'
          }`}
        >
          <h4
            className={`font-sans text-sm font-bold uppercase tracking-wider pb-3 border-b ${
              highContrast
                ? 'text-yellow-300 border-yellow-800'
                : 'text-teal-900 border-stone-300/70'
            }`}
          >
            {lang === 'tr'
              ? '1. Ders Saati: Tanışma, Tarihsel Yolculuk ve Dijital Keşif (40 Dakika)'
              : 'Period 1: Introduction, Historical Journey & Digital Discovery (40 Minutes)'}
          </h4>

          {/* A. Ön Test */}
          <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
            <div className="font-bold">
              {lang === 'tr'
                ? 'A. Ön Test Uygulaması (5 Dakika)'
                : 'A. Pre-Test Application (5 Minutes)'}
            </div>
            <p className="opacity-85">
              {lang === 'tr'
                ? 'Derse başlamadan önce öğrencilerin hazırbulunuşluk düzeyini ölçmek amacıyla 12 soruluk Heybem Sanat Ön Testi uygulanır.'
                : 'Before starting, a 12-question Heybem Sanat Pre-Test is administered to assess students’ prior knowledge.'}
            </p>
          </div>

          {/* B. Giriş ve Dikkat Çekme */}
          <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
            <div className="font-bold">
              {lang === 'tr'
                ? 'B. Giriş ve Dikkat Çekme (5 Dakika)'
                : 'B. Warm-Up & Engagement (5 Minutes)'}
            </div>
            <p className="opacity-85">
              {lang === 'tr'
                ? 'Akran eğitmenler (veya öğretmen) projeyi kısaca tanıtır, sınıfla etkileşim kurarak öğrencileri geçmişten günümüze uzanan sanat yolculuğuna hazırlar.'
                : 'Peer instructors (or the teacher) briefly introduce the project and engage the class to spark curiosity for the historical art journey.'}
            </p>
          </div>

          {/* C. Keşfetme ve Açıklama */}
          <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
            <div>
              <div className="font-bold">
                {lang === 'tr'
                  ? 'C. Keşfetme ve Açıklama (20 Dakika)'
                  : 'C. Exploration & Explanation (20 Minutes)'}
              </div>
              <p className="opacity-85 mt-1">
                {lang === 'tr'
                  ? 'Akıllı tahtadan görseller açılarak üç aşamalı anlatım gerçekleştirilir:'
                  : 'Using visuals on the interactive board, a three-part presentation is delivered:'}
              </p>
            </div>

            <ol className="space-y-2 pl-2 sm:pl-4 opacity-90">
              <li>
                <span className="font-semibold">
                  {lang === 'tr' ? '1. Tarih ve Mekân (Kubadabad Sarayı): ' : '1. History & Place (Kubadabad Palace): '}
                </span>
                {lang === 'tr'
                  ? 'Beyşehir Gölü ve Kubadabad Sarayı kalıntıları gösterilerek Anadolu Selçuklu dönemi ve sarayın tarihî bağlamı aktarılır.'
                  : 'Visuals of Lake Beyşehir and Kubadabad Palace ruins are shown to introduce the Anatolian Seljuk era and historical context.'}
              </li>
              <li>
                <span className="font-semibold">
                  {lang === 'tr' ? '2. Çini Sanatı ve Yapımı: ' : '2. Tile Art & Craftsmanship: '}
                </span>
                {lang === 'tr'
                  ? 'Sınıfa “Aranızda daha önce Çini Sanatı diye bir şey duyan oldu mu?” sorusu yöneltilir; cevaplar alındıktan sonra çini sanatının geleneksel Türk sanatlarındaki yeri, ham maddesi (kil ve toprak) ve yüzey estetiği pekiştirilir.'
                  : 'Students are asked if they have heard of Tile Art before, followed by its place in traditional Turkish arts, natural raw material (clay and earth), and surface aesthetics.'}
              </li>
              <li>
                <span className="font-semibold">
                  {lang === 'tr'
                    ? '3. Kubadabad Çinilerinin Özellikleri ve Motiflerin Dili: '
                    : '3. Features of Kubadabad Tiles & Language of Motifs: '}
                </span>
                {lang === 'tr'
                  ? 'Sekiz köşeli yıldız formu, baskın renkler (turkuaz, kobalt mavisi, patlıcan moru) ve çift başlı kartal, tavus kuşu, hayat ağacı gibi figürlerin sembolik anlamları incelenir.'
                  : 'The 8-pointed star form, signature palette (turquoise, cobalt blue, aubergine purple), and symbolic meanings of figures such as the double-headed eagle, peacock, and tree of life are examined.'}
              </li>
            </ol>
          </div>

          {/* D. Dijital Sergi Gezisi ve Çevre Bilinci */}
          <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
            <div className="font-bold">
              {lang === 'tr'
                ? 'D. Dijital Sergi Gezisi, Tasarım Kataloğu ve Çevre Bilinci (10 Dakika)'
                : 'D. Digital Exhibition Tour, Design Catalog & Eco-Awareness (10 Minutes)'}
            </div>
            <p className="opacity-85">
              {lang === 'tr'
                ? 'Akıllı tahtadan https://heybem-sanat.vercel.app/ adresi açılır ve site içerisindeki “Yıldızlı Sergi” bölümü etkileşimli olarak incelenir. Ardından akran öğreticilerin Kubadabad Sarayı çinilerini sadeleştirerek hazırladığı Modern Çini Motifi Tasarım Kataloğu öğrencilere tanıtılır; kültürel mirası günlük hayatta yaşatmanın ve plastik poşet yerine bez çanta kullanmanın çevreye katkısı vurgulanır.'
                : 'Open https://heybem-sanat.vercel.app/ on the interactive board to explore the Star Exhibition together, then introduce the Modern Tile Motif Design Catalog while emphasizing living cultural heritage and reducing single-use plastic with reusable tote bags.'}
            </p>
          </div>
        </div>

        {/* 2. VE 3. DERS SAATLERİ YAN YANA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 2. DERS SAATİ */}
          <div
            className={`p-5 sm:p-6 rounded-2xl border space-y-4 ${
              highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#fcfaf5] border-[#e2dacb]'
            }`}
          >
            <h4
              className={`font-sans text-sm font-bold uppercase tracking-wider pb-3 border-b ${
                highContrast
                  ? 'text-yellow-300 border-yellow-800'
                  : 'text-teal-900 border-stone-300/70'
              }`}
            >
              {lang === 'tr'
                ? '2. Ders Saati: Bez Çanta Tasarımı ve Uygulama (40 Dakika)'
                : 'Period 2: Tote Bag Design & Painting Workshop (40 Minutes)'}
            </h4>

            <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
              <div>
                <div className="font-bold">
                  {lang === 'tr'
                    ? 'A. Hazırlık ve Güvenlik (5 Dakika)'
                    : 'A. Preparation & Safety (5 Minutes)'}
                </div>
                <p className="opacity-85 mt-1">
                  {lang === 'tr'
                    ? 'Boyanın çantanın arka yüzüne geçmemesi için her öğrencinin bez çantasının içine koruyucu mukavva/karton yerleştirilir. Kullanılacak boya renkleri (turkuaz, kobalt mavisi, patlıcan moru, siyah) paletlere dağıtılır.'
                    : 'Place protective cardboard inside each tote bag to prevent paint bleed-through, and distribute turquoise, cobalt blue, aubergine purple, and black paints onto palettes.'}
                </p>
              </div>

              <div>
                <div className="font-bold">
                  {lang === 'tr' ? 'B. Çizim Aşaması (15 Dakika)' : 'B. Sketching Phase (15 Minutes)'}
                </div>
                <p className="opacity-85 mt-1">
                  {lang === 'tr'
                    ? 'Akran öğreticilerin hazırladığı Modern Çini Motifi Tasarım Kataloğu masalara dağıtılır veya akıllı tahtada açık tutulur. Öğrenciler katalogdaki Kubadabad Sarayı çinilerinin minimal tasarım örneklerinden doğrudan yararlanarak ya da kendi özgün yorumlarını katarak çantalarının merkezine kurşun kalemle eskiz çizerler. Akran öğreticiler çizim sürecinde masaları gezerek birebir rehberlik eder.'
                    : 'Share the Modern Tile Motif Design Catalog on tables or the interactive board. Students sketch their chosen minimal motif (or personal interpretation) in pencil at the center of the tote bag while peer mentors circulate to guide them.'}
                </p>
              </div>

              <div>
                <div className="font-bold">
                  {lang === 'tr' ? 'C. Boyama Aşaması (20 Dakika)' : 'C. Painting Phase (20 Minutes)'}
                </div>
                <p className="opacity-85 mt-1">
                  {lang === 'tr'
                    ? 'Öğrenciler çizdikleri minimal motiflerin iç dolgularını geleneksel renk paletine (turkuaz, kobalt mavisi, patlıcan moru) sadık kalarak boyarlar. İnce uçlu fırça ve siyah boya ile kontur (dış çizgi) hatları belirginleştirilerek çini etkisi güçlendirilir.'
                    : 'Students fill their motifs using the traditional palette (turquoise, cobalt blue, aubergine purple), then define the outer contours with a fine brush and black paint to achieve the classic tile effect.'}
                </p>
              </div>
            </div>
          </div>

          {/* 3. DERS SAATİ */}
          <div
            className={`p-5 sm:p-6 rounded-2xl border space-y-4 ${
              highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#fcfaf5] border-[#e2dacb]'
            }`}
          >
            <h4
              className={`font-sans text-sm font-bold uppercase tracking-wider pb-3 border-b ${
                highContrast
                  ? 'text-yellow-300 border-yellow-800'
                  : 'text-teal-900 border-stone-300/70'
              }`}
            >
              {lang === 'tr'
                ? '3. Ders Saati: Tamamlama, Canlı Sergi ve Değerlendirme (40 Dakika)'
                : 'Period 3: Finishing, Live Exhibition & Evaluation (40 Minutes)'}
            </h4>

            <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
              <div>
                <div className="font-bold">
                  {lang === 'tr'
                    ? 'A. Rötuş ve Kurutma (10 Dakika)'
                    : 'A. Touch-Ups & Drying (10 Minutes)'}
                </div>
                <p className="opacity-85 mt-1">
                  {lang === 'tr'
                    ? 'Yarım kalan boyamalar tamamlanır, fırçalar temizlenir ve boyanın sabitlenmesi için çantalar kısa süre kurumaya bırakılır.'
                    : 'Students complete remaining touch-ups, wash brushes, and leave their tote bags briefly to dry.'}
                </p>
              </div>

              <div>
                <div className="font-bold">
                  {lang === 'tr'
                    ? 'B. “Heybemdeki Sanat” Canlı Sergisi ve Sunum (20 Dakika)'
                    : 'B. “Art in My Saddlebag” Live Exhibition & Presentation (20 Minutes)'}
                </div>
                <p className="opacity-85 mt-1">
                  {lang === 'tr'
                    ? 'Her öğrenci tasarladığı bez çantayı kendi ellerinde tutarak sınıf önünde sergiler. Öğrenciler sırayla çantalarını arkadaşlarına gösterip katalogdaki hangi motiften ilham aldıklarını ve bu motifin ne anlama geldiğini 1–2 cümleyle anlatır (Örn: “Ben katalogdaki minimal çift başlı kartaldan ilham aldım, gücü simgeliyor”). Öğrencilerin çantalarını ellerinde tuttukları canlı sergi anı, öğretmen gözetiminde (KVKK ve gizlilik kurallarına dikkat edilerek) fotoğraflanır.'
                    : 'Each student holds up their finished tote bag in front of the class and explains in 1–2 sentences which motif inspired them and what it symbolizes. The live exhibition is photographed under teacher supervision in full compliance with privacy guidelines.'}
                </p>
              </div>

              <div>
                <div className="font-bold">
                  {lang === 'tr'
                    ? 'C. Son Test ve Kapanış (10 Dakika)'
                    : 'C. Post-Test & Closing (10 Minutes)'}
                </div>
                <p className="opacity-85 mt-1">
                  {lang === 'tr'
                    ? 'Öğrenme kazanımlarını değerlendirmek amacıyla 12 soruluk Heybem Sanat Son Testi uygulanır. Öğrencilere tasarladıkları çantaları günlük hayatta (alışverişte, kitap taşırken vb.) kullanmaları ve çanta üzerindeki karekod aracılığıyla https://heybem-sanat.vercel.app/ sitesini aileleriyle birlikte inceleyebilecekleri hatırlatılarak ders sonlandırılır.'
                    : 'The 12-question Heybem Sanat Post-Test is administered to measure learning gains. Students are encouraged to use their tote bags in daily life and explore https://heybem-sanat.vercel.app/ with their families via the QR code on the bag.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. BÖLÜM: ÖLÇME VE DEĞERLENDİRME */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ClipboardCheck
            className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`}
          />
          <h3 className="text-2xl font-bold">
            {lang === 'tr'
              ? '4. Bölüm: Ölçme ve Değerlendirme'
              : 'Section 4: Measurement & Evaluation'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            className={`p-5 rounded-xl border space-y-2 ${
              highContrast ? 'bg-zinc-900 border-yellow-800' : 'bg-[#fcfaf5] border-[#e2dacb]'
            }`}
          >
            <h4
              className={`font-sans text-xs font-bold uppercase tracking-wider ${
                highContrast ? 'text-yellow-300' : 'text-teal-800'
              }`}
            >
              {lang === 'tr' ? 'Bilişsel Değerlendirme' : 'Cognitive Assessment'}
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed opacity-85">
              {lang === 'tr'
                ? 'Ders başında uygulanan 12 soruluk Ön Test ile ders sonunda uygulanan Son Test sonuçları karşılaştırılarak öğrencilerin kazanımlara ulaşma düzeyi belirlenir.'
                : 'Students’ attainment of learning objectives is measured by comparing results from the 12-question Pre-Test and Post-Test.'}
            </p>
          </div>

          <div
            className={`p-5 rounded-xl border space-y-2 ${
              highContrast ? 'bg-zinc-900 border-yellow-800' : 'bg-[#fcfaf5] border-[#e2dacb]'
            }`}
          >
            <h4
              className={`font-sans text-xs font-bold uppercase tracking-wider ${
                highContrast ? 'text-yellow-300' : 'text-teal-800'
              }`}
            >
              {lang === 'tr' ? 'Performans Değerlendirme' : 'Performance Assessment'}
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed opacity-85">
              {lang === 'tr'
                ? 'Uygulama sürecinde öğrencinin tasarım kataloğundan yararlanma, geleneksel renk paletine uyum sağlama, özgün yorum katma ve temiz çalışma becerileri akran öğretici ve öğretmen gözlem formları ile değerlendirilir.'
                : 'During the workshop, students’ catalog use, adherence to the traditional palette, personal interpretation, and neatness are assessed via peer-mentor and teacher observation forms.'}
            </p>
          </div>
        </div>
      </div>

      {/* KORUNAN ALT BÖLÜM: KAPSAYICI EĞİTİM (ERİŞİLEBİLİRLİK) VE AKILLI TAHTA İPUÇLARI */}
      <div
        className={`p-5 sm:p-6 rounded-2xl border space-y-3 ${
          highContrast ? 'bg-zinc-900 border-yellow-700' : 'bg-[#efeae0]/80 border-[#dfd7c6]'
        }`}
      >
        <div className="flex items-center gap-2">
          <Accessibility
            className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`}
          />
          <h3 className="text-xl font-bold">
            {lang === 'tr'
              ? 'Kapsayıcı Eğitim (Erişilebilirlik) ve Akıllı Tahta İpuçları'
              : 'Inclusive Education & Interactive Board Tips'}
          </h3>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm opacity-85 leading-relaxed">
          <li>
            •{' '}
            {lang === 'tr'
              ? 'Sınıfın arka sıralarından rahat okunması için üst menüdeki "Büyük Yazı (A+)" ve parlak sınıf ışığında "Yüksek Kontrast" modunu açabilirsiniz.'
              : 'Enable "Large Text (A+)" for back-row visibility and "High Contrast" in bright classrooms.'}
          </li>
          <li>
            •{' '}
            {lang === 'tr'
              ? 'Yıldızlı Sergi’de görsele tıklayarak açılan "Yakından İncele" penceresiyle fırça darbelerini ve kontürleri %300’e kadar büyüterek gösterebilirsiniz.'
              : 'Use the fullscreen "Inspect Closely" lightbox up to 300% zoom to demonstrate brushwork and contours.'}
          </li>
          <li>
            •{' '}
            {lang === 'tr'
              ? 'Farklı hızlarda öğrenen öğrenciler için Yıldız Kurgusu’nda 3×3 (Kalfa) ve 4×4 (Başusta) seçenekleri ile farklı zorluk seviyeleri sunulmuştur.'
              : 'Differentiate instruction using 3×3 (Journeyman) and 4×4 (Grand Master) puzzle difficulty options.'}
          </li>
          <li>
            •{' '}
            {lang === 'tr'
              ? 'İngilizce dersleriyle disiplinlerarası etkinlik yapmak veya uluslararası konuklara sunmak için üst menüden tek tıkla "English" moduna geçebilirsiniz.'
              : 'Switch to English mode in one click for interdisciplinary language lessons or international showcases.'}
          </li>
        </ul>
      </div>
    </section>
  );
};
