import React, { useState } from 'react';
import {
  Accessibility,
  BookOpen,
  Check,
  ClipboardCheck,
  Clock,
  FileText,
  MessageSquareQuote,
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
      subject: { tr: 'Fen Bilimleri', en: 'Science' },
      text: {
        tr: 'Bakır, kobalt, manganez ve demir oksit minerallerinin ısı ile renge dönüşümü (sır altı tekniği).',
        en: 'Metal oxide minerals (copper, cobalt, manganese, iron) transforming into glaze colors under heat.',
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

  // 1. BÖLÜM: DERSİN KÜNYESİ
  const lessonMeta = [
    {
      label: { tr: 'Dersin Adı', en: 'Course Name' },
      value: { tr: 'Görsel Sanatlar', en: 'Visual Arts' },
    },
    {
      label: { tr: 'Sınıf Düzeyi', en: 'Grade Level' },
      value: {
        tr: '4. Sınıf (6. sınıf öğrencilerinin rehberliğinde akran öğretimi modeliyle veya sınıf/görsel sanatlar öğretmeni yönetiminde)',
        en: '4th Grade (via peer-instruction led by 6th-grade mentors, or guided by a classroom/visual arts teacher)',
      },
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
      tr: 'Geleneksel Türk sanatlarından biri olan çini sanatını, ham maddesini (kil ve toprak) ve sır tekniğini tanır.',
      en: 'Recognizes traditional Turkish tile art, its raw material (clay and earth), and the glazing technique.',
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

  const speechBoxClass = highContrast
    ? 'border-l-4 border-yellow-400 bg-zinc-950 p-4 rounded-r-xl space-y-1.5'
    : 'border-l-4 border-teal-800 bg-[#efeae0]/90 p-4 rounded-r-xl space-y-1.5';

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
          <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
            <div className="font-bold">
              {lang === 'tr'
                ? 'B. Giriş ve Dikkat Çekme (5 Dakika)'
                : 'B. Warm-Up & Engagement (5 Minutes)'}
            </div>
            <p className="opacity-85">
              {lang === 'tr'
                ? 'Akran eğitmenler kendilerini tanıtır ve sınıfla etkileşim kurar:'
                : 'Peer instructors introduce themselves and engage the class:'}
            </p>
            <div className={speechBoxClass}>
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <MessageSquareQuote
                  className={`w-4 h-4 ${highContrast ? 'text-yellow-300' : 'text-teal-800'}`}
                />
                <span>
                  {lang === 'tr'
                    ? 'Akran Eğitmen Konuşma Metni – Tanışma'
                    : 'Peer Instructor Script – Welcome'}
                </span>
              </div>
              <p className="italic opacity-90">
                {lang === 'tr'
                  ? '“Merhaba arkadaşlar! Biz Bolvadin Hasan Gemici Ortaokulu öğrencileriyiz ve bugün size ‘Heybem Sanat’ projemizle geldik. Geçmişten günümüze uzanan çok güzel sanat eserleri var. Bugün sizlerle onları keşfedeceğiz. Hazırsanız zamanda küçük bir yolculuğa çıkalım mı?”'
                  : '“Hello friends! We are students from Bolvadin Hasan Gemici Middle School, and today we brought our ‘Heybem Sanat’ project to you. There are wonderful artworks stretching from the past to the present. Are you ready to take a short journey through time?”'}
              </p>
            </div>
          </div>

          {/* C. Keşfetme ve Açıklama */}
          <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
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

            {/* C.1 */}
            <div className="space-y-2 pl-2 sm:pl-4">
              <div className="font-semibold">
                {lang === 'tr'
                  ? '1. Tarih ve Mekân (Kubadabad Sarayı): Beyşehir Gölü ve Kubadabad Sarayı kalıntıları gösterilir.'
                  : '1. History & Place (Kubadabad Palace): Visuals of Lake Beyşehir and Kubadabad Palace ruins are shown.'}
              </div>
              <div className={speechBoxClass}>
                <div className="text-xs font-bold">
                  {lang === 'tr'
                    ? 'Akran Eğitmen Konuşma Metni – Tarih ve Mekân'
                    : 'Peer Instructor Script – History & Place'}
                </div>
                <p className="italic opacity-90">
                  {lang === 'tr'
                    ? '“Bundan yaklaşık 800 yıl önce, yani 1200’lü yıllarda bu topraklarda Anadolu Selçuklu Devleti yaşıyordu. Onların Konya’daki Beyşehir Gölü kıyısında, manzarası harika bir yazlık sarayları vardı: Kubadabad Sarayı. O zamanlar kamera olmadığı için Selçuklular, duvarlarına bir resimli hikâye kitabı yapmış; kötülüklerden koruyan efsanevi canlıları ve doğadaki hayvanları bu parlak çinilere işlemişler.”'
                    : '“About 800 years ago, in the 1200s, the Anatolian Seljuk State flourished here. Along the scenic shores of Lake Beyşehir in Konya stood their summer palace: Kubadabad Palace. Since there were no cameras back then, they turned the palace walls into an illustrated storybook of mythical guardians and Anatolian wildlife on gleaming tiles.”'}
                </p>
              </div>
            </div>

            {/* C.2 */}
            <div className="space-y-2 pl-2 sm:pl-4">
              <div className="font-semibold">
                {lang === 'tr'
                  ? '2. Çini Sanatı ve Yapımı: Sınıfa “Aranızda daha önce Çini Sanatı diye bir şey duyan oldu mu?” sorusu yöneltilir; cevaplar alındıktan sonra temel kavramlar hep bir ağızdan tekrar ettirilir.'
                  : '2. Tile Art & Craftsmanship: Students are asked if they have heard of Tile Art before, and core terms (Tile Art, Clay & Earth, Glaze) are repeated aloud together.'}
              </div>
              <div className={speechBoxClass}>
                <div className="text-xs font-bold">
                  {lang === 'tr'
                    ? 'Akran Eğitmen Konuşma Metni – Çini Sanatı, Fırın ve Sır'
                    : 'Peer Instructor Script – Tile Art, Kiln & Glaze'}
                </div>
                <p className="italic opacity-90">
                  {lang === 'tr'
                    ? '“Evet, işte saray duvarlarını süsleyen bu sanat, bizim en köklü geleneksel Türk sanatlarımızdan biri olan Çini Sanatıdır! Haydi hep birlikte söyleyelim, bu sanatın adı neymiş? (Sınıf: ‘Çini Sanatı!’) Peki çini neyden üretilir? Temel ham maddesi doğadan aldığımız kil ve topraktır. Söyleyelim bakalım, çini neyden yapılırmış? (Sınıf: ‘Kil ve topraktan!’) Ustalar bu kil ve toprağı şekillendirip fırında pişiriyor, sonra da üzerine harika desenler çiziyorlardı. Ama bu fırınlar evimizdeki kek pişirdiğimiz 200–250 derecelik fırınlara hiç benzemez; çini fırınları tam 900–1000 dereceye kadar çıkar, yani lavlar kadar çok sıcaktır! Desenler çizildikten sonra renklerin solmaması ve yüzeyin cam gibi ışıl ışıl parlaması için üzerine şeffaf bir kaplama sürülür. Biz bu cam gibi parlak kaplamaya ‘Sır’ diyoruz. Haydi en yüksek sesle tekrar edelim, cam gibi parlak kaplamaya ne diyormuşuz? (Sınıf: ‘Sır!’)”'
                    : '“Yes, this art adorning palace walls is one of our deepest traditional Turkish arts: Tile Art! Made from natural clay and earth, tiles are shaped and fired in kilns reaching 900–1000°C—as hot as lava! After painting the motifs, a transparent glass-like coating called ‘Glaze’ (Sır) is applied so the colors stay brilliant forever.”'}
                </p>
              </div>
            </div>

            {/* C.3 */}
            <div className="space-y-2 pl-2 sm:pl-4">
              <div className="font-semibold">
                {lang === 'tr'
                  ? '3. Kubadabad Çinilerinin Özellikleri ve Motiflerin Dili: Yıldız çini örnekleri üzerinden form, renk ve semboller incelenir.'
                  : '3. Features of Kubadabad Tiles & Language of Motifs: Form, colors, and symbols are examined on star tiles.'}
              </div>
              <div className={speechBoxClass}>
                <div className="text-xs font-bold">
                  {lang === 'tr'
                    ? 'Akran Eğitmen Konuşma Metni – Form, Renk ve Semboller'
                    : 'Peer Instructor Script – Form, Colors & Symbols'}
                </div>
                <p className="italic opacity-90">
                  {lang === 'tr'
                    ? '“Kubadabad Sarayı’ndaki çiniler çok özeldir. Çünkü o dönemde bugünkü gibi kâğıt veya tuval üzerine resim yapmak yaygın değildi; resim sanatının yerini saray duvarlarındaki bu çiniler tutuyordu.”'
                    : '“Kubadabad Palace tiles are extraordinary because painting on paper or canvas was not common back then—these palace wall tiles served as the paintings of their era.”'}
                </p>
                <ul className="space-y-1 italic opacity-90 pt-1">
                  <li>
                    •{' '}
                    {lang === 'tr'
                      ? 'Şekli: Bu taşlar tam olarak sekiz köşeli yıldız! Ustalar bu yıldızları ve aralarındaki parçaları tıpkı bir yapboz gibi birbirine geçecek şekilde yapmışlar.'
                      : 'Shape: Precisely 8-pointed stars fitted together with cross tiles just like a puzzle.'}
                  </li>
                  <li>
                    •{' '}
                    {lang === 'tr'
                      ? 'Renkleri: Baktığınızda en çok üç rengi fark edersiniz: Gölün ve gökyüzünün rengi turkuaz, derin kobalt mavisi ve patlıcan moru. Haydi renkleri birlikte sayalım: Turkuaz, kobalt mavisi ve patlıcan moru!'
                      : 'Colors: Three signature hues stand out—turquoise of lake and sky, deep cobalt blue, and aubergine purple.'}
                  </li>
                  <li>
                    •{' '}
                    {lang === 'tr'
                      ? 'Figürleri ve Anlamları: İçlerinde araba ya da uçak değil; hayvan, kuş ve doğa figürleri vardır. Çift başlı kartal iki başıyla hem doğuyu hem batıyı gözler; yani gücü ve koruyuculuğu simgeler. Tavus kuşu ve hayat ağacı ise bereketi, iyiliği ve sonsuz hayatı anlatır.'
                      : 'Figures & Meanings: Animals, birds, and nature—the double-headed eagle watches East and West symbolizing power and protection, while the peacock and tree of life symbolize abundance, goodness, and eternal life.'}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* D. Dijital Sergi Gezisi ve Çevre Bilinci */}
          <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
            <div className="font-bold">
              {lang === 'tr'
                ? 'D. Dijital Sergi Gezisi, Tasarım Kataloğu ve Çevre Bilinci (10 Dakika)'
                : 'D. Digital Exhibition Tour, Design Catalog & Eco-Awareness (10 Minutes)'}
            </div>
            <p className="opacity-85">
              {lang === 'tr'
                ? 'Akıllı tahtadan https://heybem-sanat.vercel.app/ adresi açılır ve site içerisindeki “Yıldızlı Sergi” bölümü etkileşimli olarak incelenir. Ardından akran öğreticilerin Kubadabad Sarayı çinilerini sadeleştirerek hazırladığı Modern Çini Motifi Tasarım Kataloğu öğrencilere tanıtılır.'
                : 'Open https://heybem-sanat.vercel.app/ on the interactive board to explore the Star Exhibition together, then introduce the Modern Tile Motif Design Catalog prepared by peer mentors.'}
            </p>
            <div className={speechBoxClass}>
              <div className="text-xs font-bold">
                {lang === 'tr'
                  ? 'Akran Eğitmen Konuşma Metni – Uygulamaya Geçiş ve Çevre Bilinci'
                  : 'Peer Instructor Script – Transition to Studio & Sustainability'}
              </div>
              <p className="italic opacity-90">
                {lang === 'tr'
                  ? '“Az sonra hem sitede gördüğünüz hem de tasarım kataloğumuzdaki bu minimal motiflerden yararlanarak kendi bez çantalarımızı tasarlayacağız. Peki bu 800 yıllık motifleri neden bugün bez çantalarımıza çiziyoruz? Çünkü kültürel mirasımıza sahip çıkmak için onları sadece müzelerde bırakmamalı, günlük hayatımızda yaşatmalı ve gelecek nesillere aktarmalıyız. Üstelik tek kullanımlık plastik poşetler yerine kendi tasarladığımız bez çantaları kullandığımızda, doğadaki plastik atıkları azaltarak çevremizi de korumuş oluruz. Şimdi kendi tarihî bez çantanızı tasarlamaya hazır mısınız?”'
                  : '“Next, we will design our own canvas tote bags inspired by these minimalized 800-year-old motifs. Carrying cultural heritage in daily life keeps it alive for future generations—and choosing reusable canvas bags over single-use plastic helps protect our environment too. Are you ready to design your own heritage tote bag?”'}
              </p>
            </div>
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
