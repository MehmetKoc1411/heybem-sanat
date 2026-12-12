import type { MineralItem, TileItem } from '../types';

export const MINERALS_DATA: MineralItem[] = [
  {
    id: 'firuze',
    name: { tr: 'Bakır Oksit Cevheri', en: 'Copper Oxide Ore' },
    colorName: { tr: 'Firuze (Turkuaz)', en: 'Turquoise' },
    hex: '#0d9488',
    origin: {
      tr: 'Alkali sır içine katılan bakır oksit minerallerinin fırınlanmasıyla elde edilir.',
      en: 'Obtained by firing copper oxide minerals mixed into an alkaline glaze.'
    },
    story: {
      tr: 'Selçuklu saraylarının vazgeçilmez rengidir; gökyüzünü, suyu ve huzuru simgeler.',
      en: 'The signature color of Seljuk palaces, symbolizing the sky, water, and serenity.'
    }
  },
  {
    id: 'kobalt',
    name: { tr: 'Kobalt Oksit Taşı', en: 'Cobalt Oxide Stone' },
    colorName: { tr: 'Kobalt Mavisi (Lacivert)', en: 'Cobalt Blue' },
    hex: '#1e3a8a',
    origin: {
      tr: 'Yüksek ısıya dayanıklı kobalt minerallerinin öğütülüp sır altına işlenmesiyle oluşur.',
      en: 'Created by grinding heat-resistant cobalt minerals and applying them under the glaze.'
    },
    story: {
      tr: 'Sonsuzluğu, derinliği ve hükümdarlık asaletini anlatan en güçlü çini rengidir.',
      en: 'The strongest tile hue representing infinity, depth, and royal nobility.'
    }
  },
  {
    id: 'patlican-moru',
    name: { tr: 'Manganez Oksit Minerali', en: 'Manganese Oxide Mineral' },
    colorName: { tr: 'Patlıcan Moru', en: 'Aubergine Purple' },
    hex: '#581c87',
    origin: {
      tr: 'Doğal manganez oksit bileşiklerinin fırın atmosferinde pişirilmesiyle ortaya çıkar.',
      en: 'Emerges when natural manganese oxide compounds are fired in the kiln.'
    },
    story: {
      tr: 'Kubadabad figürlerine gizem ve zenginlik katan nadir saray tonudur.',
      en: 'A rare palace tone adding mystery and richness to Kubadabad figures.'
    }
  },
  {
    id: 'siyah',
    name: { tr: 'Krom ve Demir Oksit', en: 'Chromium & Iron Oxide' },
    colorName: { tr: 'Çini Siyahı (Kontür)', en: 'Tile Black (Contour)' },
    hex: '#1c1917',
    origin: {
      tr: 'Kromit ve demir oksit karışımının yüksek sıcaklıkta akmadan sabitlenmesiyle elde edilir.',
      en: 'Obtained by stabilizing a chromite and iron oxide mix without bleeding at high heat.'
    },
    story: {
      tr: 'Figürlerin keskin hatlarını çizen ve diğer renklerin birbirine karışmasını önleyen iskelettir.',
      en: 'The skeleton that draws sharp figure outlines and prevents other glazes from bleeding.'
    }
  }
];

export const TILES_DATA: TileItem[] = [
  {
    id: 'cift-basli-kartal',
    image: '/images/tiles/cift-basli-kartal.png',
    category: 'saray',
    title: { tr: 'Çift Başlı Kartal', en: 'Double-Headed Eagle' },
    symbolTag: { tr: 'Koruyuculuk ve Kudret', en: 'Protection and Power' },
    shortDesc: {
      tr: 'Anadolu Selçuklu Devleti’nin en yüce koruyucu arması olan Çift Başlı Kartal, sekiz köşeli yıldızın tam merkezine mutlak simetriyle işlenmiştir. Göğsündeki madalyonda yer alan "Es-Sultan" yazısı, bu çininin doğrudan Sultan Alâeddin Keykubad’ın taht salonu duvarları için üretildiğini belgeleyen nadir bir saray mührüdür.',
      en: 'The supreme protective emblem of the Anatolian Seljuk State, the Double-Headed Eagle is set in strict symmetry at the heart of the eight-pointed star. The "Es-Sultan" inscription on its chest proves this tile was crafted specifically for Sultan Alaeddin Keykubad’s throne hall.'
    },
    story: {
      tr: 'Ben Kubadabad Sarayı’nın en yüksek duvarından Beyşehir Gölü’nün ufuklarını gözleyen Çift Başlı Kartal’ım! Bir başım doğudan doğan güneşi, diğer başım batıya uzanan yolları kollar; kanatlarımı açtığımda sarayın üzerine sarsılmaz bir huzur gölgesi düşer. Ustalar göğsümün tam ortasına Sultan Alâeddin Keykubad’ın unvanını işlerken, kobalt mavisi fırça darbeleriyle beni devletin koruyucu mührü kıldılar.',
      en: 'I am the Double-Headed Eagle watching the horizons of Lake Beyşehir from the highest wall of Kubadabad Palace! One head guards the rising sun in the East while the other watches the western roads, casting a shadow of peace over the court. Bearing Sultan Alaeddin Keykubad’s title upon my chest in deep cobalt, I stand as the protective seal of the realm.'
    },
    dominantColors: ['kobalt', 'siyah'],
    hotspots: [
      {
        id: 'kartal-yazi',
        x: 50,
        y: 52,
        label: { tr: 'Göğüsteki "Es-Sultan" Yazısı', en: '"Es-Sultan" Inscription' },
        detail: {
          tr: 'Kartalın tam göğsünde yer alan bu Arapça yazı, eserin doğrudan Sultan Alâeddin Keykubad’ın saray arması olduğunu kanıtlar.',
          en: 'This calligraphy on the eagle’s chest proves it served as the royal coat of arms for Sultan Alaeddin Keykubad.'
        }
      },
      {
        id: 'kartal-bas',
        x: 50,
        y: 26,
        label: { tr: 'Doğu ve Batıya Bakan İki Baş', en: 'Two Heads Facing East & West' },
        detail: {
          tr: 'İki farklı yöne bakan başlar, devletin hem doğu hem batı sınırlarındaki uyanıklığını ve koruyucu gücünü simgeler.',
          en: 'Heads facing opposite directions symbolize vigilance and protective dominion over both East and West.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Çift Başlı Kartal çinisinin göğsünde hangi unvan yazılıdır?',
          en: 'Which title is written on the chest of the Double-Headed Eagle tile?'
        },
        options: {
          tr: ['Es-Sultan', 'El-Melik', 'El-Hakan'],
          en: ['Es-Sultan', 'El-Melik', 'El-Hakan']
        },
        correctIndex: 0,
        hint: {
          tr: 'Hikâyede Sultan Alâeddin Keykubad’ın unvanından bahsediliyordu.',
          en: 'Remember the title of Sultan Alaeddin Keykubad mentioned in the story.'
        }
      },
      {
        question: {
          tr: 'Kartalın iki farklı yöne bakması neyi simgeler?',
          en: 'What does the eagle looking in two directions symbolize?'
        },
        options: {
          tr: ['Doğu ve batının koruyuculuğunu', 'Mevsim değişimlerini', 'Deniz yolculuklarını'],
          en: ['Guardianship of East and West', 'Seasonal changes', 'Sea voyages']
        },
        correctIndex: 0,
        hint: {
          tr: 'İki başın baktığı coğrafi yönleri düşün.',
          en: 'Think about the two cardinal directions the heads face.'
        }
      },
      {
        question: {
          tr: 'Bu eser hangi Selçuklu sarayının kalıntılarından çıkarılmıştır?',
          en: 'From which Seljuk palace ruins was this artifact excavated?'
        },
        options: {
          tr: ['Kubadabad Sarayı', 'Topkapı Sarayı', 'İshak Paşa Sarayı'],
          en: ['Kubadabad Palace', 'Topkapi Palace', 'Ishak Pasha Palace']
        },
        correctIndex: 0,
        hint: {
          tr: 'Beyşehir Gölü kıyısındaki 13. yüzyıl sarayı.',
          en: 'The 13th-century palace on the shores of Lake Beyşehir.'
        }
      }
    ]
  },
  {
    id: 'cennet-kusu',
    image: '/images/tiles/cennet-kusu.png',
    category: 'mitoloji',
    title: { tr: 'Cennet Kuşu (Tavus)', en: 'Bird of Paradise (Peacock)' },
    symbolTag: { tr: 'Zarafet ve Sonsuzluk', en: 'Elegance and Eternity' },
    shortDesc: {
      tr: 'Sır altı tekniğinin en zarif fırça işçiliğini sergileyen bu eserde tavus kuşu, saray bahçelerinin dinginliğini ve cennet tasvirini yansıtır. Kuyruk tüylerinin bitkisel kıvrımlara dönüştürülmesi, Selçuklu nakkaşlarının doğayı yıldız çerçevesine nasıl uyarladığının eşsiz bir örneğidir.',
      en: 'Showcasing the finest underglaze brushwork, this peacock evokes the serenity of palace gardens and paradise imagery. Transforming its tail feathers into vegetal scrolls exemplifies how Seljuk illuminators adapted nature to the star frame.'
    },
    story: {
      tr: 'Beyşehir Gölü’nün sabah rüzgârı saray pencerelerinden içeri süzüldüğünde, firuze ve kobalt mavisi tüylerimdeki parıltılar suyun üzerindeki ışık oyunlarına karışırdı. Selçuklu ustaları beni sonsuz güzelliğin ve cennet bahçelerinin habercisi olarak yıldızların kalbine işledi. Yüzyıllardır Karatay Medresesi’nin sessizliğinde, bana bakan her göze iyiliğin ve zarafetin ölümsüz olduğunu fısıldarım.',
      en: 'When the morning breeze of Lake Beyşehir drifted through palace windows, the glints in my turquoise and cobalt feathers mingled with ripples of sunlight on the water. Seljuk masters carved me into the heart of stars as a herald of eternal beauty, whispering across the centuries that grace endures forever.'
    },
    dominantColors: ['firuze', 'kobalt'],
    hotspots: [
      {
        id: 'tavus-kuyruk',
        x: 64,
        y: 56,
        label: { tr: 'Göz Desenli Kuyruk Tüyleri', en: 'Eye-Patterned Tail Feathers' },
        detail: {
          tr: 'Kuyruk üzerindeki dairesel motifler her şeyi gören bilgeliği ve sonsuz yaşam döngüsünü simgeler.',
          en: 'Circular eye motifs on the tail feathers symbolize all-seeing wisdom and eternal life.'
        }
      },
      {
        id: 'tavus-sorguc',
        x: 38,
        y: 28,
        label: { tr: 'Baş Sorgucu ve Zarif Duruş', en: 'Head Crest & Graceful Posture' },
        detail: {
          tr: 'Başındaki üçlü sorguç, saray bahçelerindeki soyluluğu ve barışı temsil eder.',
          en: 'The triple crest on its head represents nobility and peace in royal palace gardens.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Cennet Kuşu figürü Selçuklu sanatında neyi temsil eder?',
          en: 'What does the Bird of Paradise represent in Seljuk art?'
        },
        options: {
          tr: ['Zarafet ve sonsuzluğu', 'Savaş stratejisini', 'Kış mevsimini'],
          en: ['Elegance and eternity', 'War strategy', 'Winter season']
        },
        correctIndex: 0,
        hint: {
          tr: 'Kuyruk tüyleri ve cennet bahçeleriyle kurulan bağı hatırla.',
          en: 'Recall the connection to paradise gardens and beauty.'
        }
      },
      {
        question: {
          tr: 'Bu çinide en baskın görülen iki geleneksel renk hangisidir?',
          en: 'Which two traditional colors are most prominent in this tile?'
        },
        options: {
          tr: ['Firuze ve kobalt mavisi', 'Sarı ve turuncu', 'Kırmızı ve pembe'],
          en: ['Turquoise and cobalt blue', 'Yellow and orange', 'Red and pink']
        },
        correctIndex: 0,
        hint: {
          tr: 'Hikâyede tüylerinin renginden söz ediyordu.',
          en: 'The story mentioned the colors of its feathers.'
        }
      },
      {
        question: {
          tr: 'Kubadabad çinileri günümüzde hangi müzede sergilenmektedir?',
          en: 'In which museum are Kubadabad tiles exhibited today?'
        },
        options: {
          tr: ['Konya Karatay Medresesi', 'Anadolu Medeniyetleri Müzesi', 'Efes Müzesi'],
          en: ['Konya Karatay Madrasa', 'Museum of Anatolian Civilizations', 'Ephesus Museum']
        },
        correctIndex: 0,
        hint: {
          tr: 'Konya’daki ünlü Çini Eserler Müzesi.',
          en: 'The famous Tile Works Museum in Konya.'
        }
      }
    ]
  },
  {
    id: 'tasmali-pars',
    image: '/images/tiles/tasmali-pars.png',
    category: 'saray',
    title: { tr: 'Tasmalı Pars', en: 'Collared Leopard' },
    symbolTag: { tr: 'Asalet ve Sadakat', en: 'Nobility and Loyalty' },
    shortDesc: {
      tr: 'Boynundaki süslü tasmasıyla Selçuklu saraylarındaki av kültürünü ve hükümdara bağlılığı anlatan nadir figürdür. Manganez oksitle elde edilen patlıcan moru benek işçiliği ve sırtına doğru kıvrılan kuyruğu, esere hem asalet hem de ritmik bir hareket kazandırır.',
      en: 'A rare figure depicting Seljuk palace hunting culture and loyalty to the ruler with its ornate collar. Manganese-purple spot detailing and the tail arching over its back lend both nobility and rhythmic motion.'
    },
    story: {
      tr: 'Toros Dağları’nın sarp kayalıklarından gelip sarayın çevik ve asil avcısı Tasmalı Pars oldum! Boynumdaki altın işlemeli tasma bir esaret değil; vahşi gücümün bilgelik ve sadakatle dizginlendiğini gösterir. Sultanın av törenlerinde en önde yürür, fırça beneklerimdeki patlıcan moru ışıltıyla saray duvarlarında asaleti temsil ederim.',
      en: 'Coming from the rugged cliffs of the Taurus Mountains, I became the agile and noble Collared Leopard of the palace! The ornate collar around my neck is no chain, but proof that wild strength is elevated by wisdom and loyalty in the Sultan’s royal hunts.'
    },
    dominantColors: ['patlican-moru', 'siyah'],
    hotspots: [
      {
        id: 'pars-tasma',
        x: 38,
        y: 38,
        label: { tr: 'Boyundaki Saray Tasması', en: 'Royal Palace Collar' },
        detail: {
          tr: 'Bu tasma, parsın vahşi doğadan alınıp sultanın özel av maiyetinde eğitildiğini gösterir.',
          en: 'This collar indicates the leopard was trained for the Sultan’s royal hunting retinue.'
        }
      },
      {
        id: 'pars-benek',
        x: 56,
        y: 52,
        label: { tr: 'Manganez Moru Benek İşçiliği', en: 'Manganese Purple Spot Work' },
        detail: {
          tr: 'Çini ustası kürk dokusunu vermek için fırça darbelerini ritmik benekler halinde uygulamıştır.',
          en: 'The artisan applied rhythmic brush dots to convey the texture of the leopard’s coat.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Pars figürünün boynundaki tasma neyi ifade eder?',
          en: 'What does the collar around the leopard’s neck signify?'
        },
        options: {
          tr: ['Saraya bağlılık ve evcilleştirilmiş güç', 'Göç yolculuğu', 'Müzik şenliği'],
          en: ['Loyalty to the palace and tamed strength', 'Migration journey', 'Music festival']
        },
        correctIndex: 0,
        hint: {
          tr: 'Vahşi bir hayvanın saray kültüründeki yerini düşün.',
          en: 'Think about a wild animal’s role in royal palace life.'
        }
      },
      {
        question: {
          tr: 'Tasmalı Pars çinisi hangi formdaki bir çini üzerine işlenmiştir?',
          en: 'On what geometric shape is the Collared Leopard tile crafted?'
        },
        options: {
          tr: ['8 köşeli yıldız', 'Üçgen', 'Altıgen'],
          en: ['8-pointed star', 'Triangle', 'Hexagon']
        },
        correctIndex: 0,
        hint: {
          tr: 'Kubadabad çinilerinin tamamının ortak yıldız formunu hatırla.',
          en: 'Remember the signature star form of Kubadabad tiles.'
        }
      },
      {
        question: {
          tr: 'Bu figür Selçuklu saray yaşamının hangi geleneğine ışık tutar?',
          en: 'Which tradition of Seljuk palace life does this figure illuminate?'
        },
        options: {
          tr: ['Saray av törenleri', 'Deniz ticareti', 'Tarım hasadı'],
          en: ['Royal hunting ceremonies', 'Maritime trade', 'Agricultural harvest']
        },
        correctIndex: 0,
        hint: {
          tr: 'Hikâyede sultanın hangi törenlerinde yürüdüğünü söylüyordu?',
          en: 'Which ceremonies of the Sultan did it mention walking in?'
        }
      }
    ]
  },
  {
    id: 'hayat-agaci',
    image: '/images/tiles/hayat-agaci.png',
    category: 'doga',
    title: { tr: 'Hayat Ağacı', en: 'Tree of Life' },
    symbolTag: { tr: 'Bereket ve Yaşam Döngüsü', en: 'Abundance and Cycle of Life' },
    shortDesc: {
      tr: 'Kökleriyle toprağa, dallarıyla gökyüzüne uzanan; doğaya saygıyı, evrensel düzeni ve bereketi simgeleyen köklü Türk-İslam motifidir. Eksensel simetriyle işlenen dalları ve yaprak kıvrımları, kainattaki uyumu sekiz köşeli yıldız içinde özetler.',
      en: 'Reaching to the earth with its roots and the sky with its branches, this core Turkic-Islamic motif symbolizes nature, cosmic order, and abundance. Axially symmetrical boughs summarize universal harmony within the eight-pointed star.'
    },
    story: {
      tr: 'Köklerim toprağın derinliklerine, dallarım ise gökyüzündeki yıldızlara uzanır. Dallarıma konan kuşlarla birlikte yer ile gök arasındaki dengeyi, bereketi ve yaşamın hiç kesilmeyen döngüsünü anlatırım. Kubadabad ustaları yapraklarımı firuze ve kobaltla işlerken, insanın doğayla uyum içinde yaşadığında çoğalıp güzelleşeceğini müjdelediler.',
      en: 'My roots reach deep into the earth and my branches stretch to the stars. Together with the birds perching on my boughs, I tell of balance between earth and sky, abundance, and the unbroken cycle of life.'
    },
    dominantColors: ['firuze', 'kobalt'],
    hotspots: [
      {
        id: 'agac-simetri',
        x: 50,
        y: 44,
        label: { tr: 'Eksenel Simetri ve Dallar', en: 'Axial Symmetry & Branches' },
        detail: {
          tr: 'Sağ ve sol dalların kusursuz dengesi, evrendeki düzeni ve doğa uyumunu temsil eder.',
          en: 'The balanced left and right branches represent cosmic order and harmony in nature.'
        }
      },
      {
        id: 'agac-kok',
        x: 50,
        y: 72,
        label: { tr: 'Toprağa Tutunan Kökler', en: 'Earthbound Roots' },
        detail: {
          tr: 'Ağacın tabanındaki kıvrımlar, yaşamın toprağın bereketinden beslendiğini vurgular.',
          en: 'Scrolls at the base emphasize that all life draws nourishment from the earth.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Hayat Ağacı motifi hangi iki âlem arasında köprü kurar?',
          en: 'Between which two realms does the Tree of Life bridge?'
        },
        options: {
          tr: ['Yer (toprak) ve gökyüzü', 'Gece ve gündüz', 'Yaz ve kış'],
          en: ['Earth and sky', 'Night and day', 'Summer and winter']
        },
        correctIndex: 0,
        hint: {
          tr: 'Ağacın köklerinin ve dallarının uzandığı yerleri düşün.',
          en: 'Think about where its roots and branches reach.'
        }
      },
      {
        question: {
          tr: 'Hayat Ağacı motifinin temel sembolik anlamı nedir?',
          en: 'What is the core symbolic meaning of the Tree of Life?'
        },
        options: {
          tr: ['Bereket ve yaşamın sürekliliği', 'Yalnızlık', 'Korku'],
          en: ['Abundance and continuity of life', 'Solitude', 'Fear']
        },
        correctIndex: 0,
        hint: {
          tr: 'Doğanın canlılığını ve çoğalmasını simgeleyen kavram.',
          en: 'The concept symbolizing nature’s vitality and growth.'
        }
      },
      {
        question: {
          tr: 'Anadolu Selçuklu çinilerinde Hayat Ağacı genellikle ne ile birlikte tasvir edilir?',
          en: 'What is often depicted alongside the Tree of Life in Seljuk tiles?'
        },
        options: {
          tr: ['Dallarına konan kuşlar', 'Yelkenli gemiler', 'Saat kuleleri'],
          en: ['Birds perched on its branches', 'Sailing ships', 'Clock towers']
        },
        correctIndex: 0,
        hint: {
          tr: 'Dallarına konan kanatlı canlıları hatırla.',
          en: 'Recall the winged creatures perching on its branches.'
        }
      }
    ]
  },
  {
    id: 'kosan-at',
    image: '/images/tiles/kosan-at.png',
    category: 'doga',
    title: { tr: 'Koşan At', en: 'Galloping Horse' },
    symbolTag: { tr: 'Hız ve Özgürlük', en: 'Speed and Freedom' },
    shortDesc: {
      tr: 'Anadolu bozkırlarının enerjisini, hareketi ve yiğitliği yansıtan dinamik çini figürüdür. Havaya kalkmış ön ayakları ve rüzgârda savrulan yelesi, durağan bir yüzeyde bile güçlü bir ilerleme ve canlılık duygusu yaratır.',
      en: 'A dynamic tile figure reflecting the energy, movement, and valor of the Anatolian steppes. Raised forelegs and a windblown mane create a vivid sense of momentum even on static ceramic.'
    },
    story: {
      tr: 'Orta Asya bozkırlarından Anadolu yaylalarına uzanan yolculukta rüzgârı yelelerimde taşıyan Koşan At’ım! Nakkaş beni sekiz köşeli yıldızın içine yerleştirirken durgun bir heykel gibi değil, rüzgârla yarışan bir adımın tam ortasında yakaladı. Bakışlarımdaki canlılık, Anadolu’nun bitmeyen enerjisidir.',
      en: 'From the steppes of Central Asia to the plateaus of Anatolia, I am the Galloping Horse carrying the wind in my mane! Captured mid-stride racing the wind, I bring the freedom of the steppes and swiftness to the palace walls.'
    },
    dominantColors: ['kobalt', 'firuze'],
    hotspots: [
      {
        id: 'at-bacak',
        x: 42,
        y: 66,
        label: { tr: 'Dörtnala Hareket Duruşu', en: 'Galloping Leg Posture' },
        detail: {
          tr: 'Ön ayakların havaya kalkışı, durağan bir yüzeyde bile güçlü bir hız ve ilerleme hissi yaratır.',
          en: 'Raised forelegs create a vivid sense of speed and forward momentum even on static ceramic.'
        }
      },
      {
        id: 'at-yele',
        x: 40,
        y: 34,
        label: { tr: 'Rüzgârda Savrulan Yele', en: 'Windblown Mane' },
        detail: {
          tr: 'Kobalt mavisi kontürlerle çizilen yele hatları, Selçuklu çizgi ustalığının en zarif örneklerindendir.',
          en: 'Cobalt outlines along the mane showcase the fluidity of Seljuk brushwork.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Koşan At figürü Selçuklu kültüründe en çok hangi değeri temsil eder?',
          en: 'Which value does the Galloping Horse primarily represent in Seljuk culture?'
        },
        options: {
          tr: ['Hız, özgürlük ve yiğitlik', 'Hareketsizlik', 'Sessizlik'],
          en: ['Speed, freedom, and valor', 'Stillness', 'Silence']
        },
        correctIndex: 0,
        hint: {
          tr: 'Bozkır kültüründe atın en belirgin özelliğini düşün.',
          en: 'Think about the defining trait of the horse in steppe culture.'
        }
      },
      {
        question: {
          tr: 'Çini ustası atın hareket halinde olduğunu nasıl vurgulamıştır?',
          en: 'How did the tile master emphasize that the horse is in motion?'
        },
        options: {
          tr: ['Kaldırılmış bacakları ve savrulan yelesiyle', 'Uyurken çizerek', 'Kafese koyarak'],
          en: ['With raised legs and flowing mane', 'By drawing it sleeping', 'By placing it in a cage']
        },
        correctIndex: 0,
        hint: {
          tr: 'Koşma anındaki duruşuna odaklan.',
          en: 'Focus on its posture while galloping.'
        }
      },
      {
        question: {
          tr: 'Kubadabad çinileri hangi teknikle üretilmiştir?',
          en: 'With which technique were Kubadabad tiles produced?'
        },
        options: {
          tr: ['Sır altı tekniği', 'Yağlı boya', 'Suluboya kâğıt'],
          en: ['Underglaze technique', 'Oil paint', 'Watercolor paper']
        },
        correctIndex: 0,
        hint: {
          tr: 'Boya üzerine şeffaf sır sürülüp fırınlanan geleneksel çini tekniği.',
          en: 'The traditional tile technique fired under a transparent glaze.'
        }
      }
    ]
  },
  {
    id: 'harpi-ve-baliklar',
    image: '/images/tiles/harpi-ve-baliklar.png',
    category: 'mitoloji',
    title: { tr: 'Harpi ve Balıklar', en: 'Harpy and Fishes' },
    symbolTag: { tr: 'Gökyüzü ve Su Uyumu', en: 'Harmony of Sky and Water' },
    shortDesc: {
      tr: 'İnsan başlı kuş figürü ile etrafını saran balıkların Beyşehir Gölü’nün bereketiyle buluştuğu özgün kompozisyondur. Dolgun yanaklı, badem gözlü "Ay Yüzlü" Selçuklu portre üslubunu ve su kültürünü bir arada belgeleyen nadir bir eserdir.',
      en: 'A distinctive composition where a human-headed bird meets surrounding fishes, reflecting Lake Beyşehir’s abundance. It unites the classic moon-faced Seljuk portrait ideal with lakefront culture.'
    },
    story: {
      tr: 'Ben gökyüzünün masalsı yolcusu Harpi, etrafımdakiler ise Beyşehir Gölü’nün bereketli balıkları! Sarayımız göl kıyısında kurulduğu için suyun bolluğu ile göğün bilgeliği benim yıldızımda buluştu. Ay yüzlü tebessümümle, doğanın cömertliğine duyulan şükrü yüzyıllar ötesine taşırım.',
      en: 'I am the mythical Harpy of the sky, surrounded by the abundant fishes of Lake Beyşehir! Because our palace stood beside the lake, water’s bounty and sky’s wisdom meet within my star, carrying gratitude across the centuries.'
    },
    dominantColors: ['firuze', 'patlican-moru'],
    hotspots: [
      {
        id: 'harpi-balik',
        x: 68,
        y: 62,
        label: { tr: 'Beyşehir Gölü Balıkları', en: 'Fishes of Lake Beyşehir' },
        detail: {
          tr: 'Figürün etrafını saran balıklar, sarayın hemen önündeki Beyşehir Gölü’nün bolluğunu ve su yaşamını yansıtır.',
          en: 'Surrounding fishes reflect the abundance of Lake Beyşehir right beside the palace.'
        }
      },
      {
        id: 'harpi-yuz',
        x: 42,
        y: 34,
        label: { tr: 'Ay Yüzlü Selçuklu Portresi', en: 'Moon-Faced Seljuk Portrait' },
        detail: {
          tr: 'Dolgun yanaklar ve badem gözler, 13. yüzyıl Selçuklu insan tasvirinin karakteristik güzellik anlayışıdır.',
          en: 'Full cheeks and almond eyes represent the classic 13th-century Seljuk beauty ideal.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Bu çinideki balık figürleri sarayın hangi coğrafi özelliğine işaret eder?',
          en: 'Which geographical feature of the palace do the fishes in this tile point to?'
        },
        options: {
          tr: ['Beyşehir Gölü kıyısında yer almasına', 'Çöl ortasında kurulmasına', 'Yüksek dağ zirvesinde olmasına'],
          en: ['Being located on the shore of Lake Beyşehir', 'Being built in a desert', 'Being on a high mountain peak']
        },
        correctIndex: 0,
        hint: {
          tr: 'Balıkların yaşadığı su kaynağını ve sarayın konumunu düşün.',
          en: 'Think about the body of water next to Kubadabad Palace.'
        }
      },
      {
        question: {
          tr: 'Harpi mitolojide nasıl tasvir edilen bir varlıktır?',
          en: 'How is a Harpy depicted in mythology?'
        },
        options: {
          tr: ['İnsan başlı, kuş gövdeli', 'Balık başlı, aslan gövdeli', 'At başlı, yılan gövdeli'],
          en: ['Human-headed, bird-bodied', 'Fish-headed, lion-bodied', 'Horse-headed, snake-bodied']
        },
        correctIndex: 0,
        hint: {
          tr: 'Çinideki yüz ve kanat detaylarına dikkat et.',
          en: 'Look closely at the face and wings on the tile.'
        }
      },
      {
        question: {
          tr: 'Balık motifi Anadolu kültüründe neyin sembolüdür?',
          en: 'What does the fish motif symbolize in Anatolian culture?'
        },
        options: {
          tr: ['Bolluk ve bereketin', 'Kuraklığın', 'Karanlığın'],
          en: ['Abundance and fertility', 'Drought', 'Darkness']
        },
        correctIndex: 0,
        hint: {
          tr: 'Gölün insanlara sunduğu nimetleri düşün.',
          en: 'Think about the bounty a lake provides.'
        }
      }
    ]
  },
  {
    id: 'yaban-esegi',
    image: '/images/tiles/yaban-esegi.png',
    category: 'doga',
    title: { tr: 'Yaban Eşeği (Gür)', en: 'Wild Ass (Onager)' },
    symbolTag: { tr: 'Dayanıklılık ve Uyum', en: 'Endurance and Harmony' },
    shortDesc: {
      tr: 'Anadolu faunasının doğal yaşamını ve zorlu bozkır koşullarına dayanıklılığı simgeleyen eserdir. Uzun kulakları ve tetikte duruşu, Selçuklu sanatçılarının doğadaki gerçek canlıları sevgi ve merakla gözlemlediğini gösterir.',
      en: 'An artifact symbolizing Anatolian wildlife and resilience on the open steppe. Elongated ears and an alert stance reveal the affectionate curiosity with which Seljuk artists observed real nature.'
    },
    story: {
      tr: 'Ne saray armasıydım ne de masal kahramanı; ben Anadolu’nun sarp tepelerinde ve geniş ovalarında özgürce koşan Yaban Eşeği’yim! Selçuklu sanatçıları doğadaki her canlının evrenin uyumunda bir yeri olduğuna inandığı için beni de sarayın en güzel yıldızlarından birine resmetti.',
      en: 'Neither royal crest nor mythical hero, I am the Wild Ass roaming freely across Anatolia’s hills and plains! Because Seljuk artists valued every living creature in cosmic harmony, they painted me onto a palace star.'
    },
    dominantColors: ['kobalt', 'siyah'],
    hotspots: [
      {
        id: 'esek-kulak',
        x: 38,
        y: 28,
        label: { tr: 'Uzun Kulaklar ve Dikkatli Bakış', en: 'Long Ears & Alert Gaze' },
        detail: {
          tr: 'Sanatçı, hayvanın doğadaki çevik ve tetikte karakterini uzun kulak çizgileriyle belirginleştirmiştir.',
          en: 'The artist accentuated the animal’s alert wild character through elongated ear contours.'
        }
      },
      {
        id: 'esek-bitki',
        x: 64,
        y: 44,
        label: { tr: 'Rumi Bitkisel Kıvrımlar', en: 'Rumi Floral Scrolls' },
        detail: {
          tr: 'Boşlukları dolduran kıvrımlı yapraklar, figürün Anadolu bozkırındaki doğal yaşam alanını simgeler.',
          en: 'Curving leaves filling the background represent its natural Anatolian steppe habitat.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Yaban Eşeği gibi yaban hayvanlarının saray çinilerinde yer alması neyi gösterir?',
          en: 'What does featuring wild animals like the Wild Ass on palace tiles show?'
        },
        options: {
          tr: ['Selçuklu sanatının doğaya ve canlılara verdiği önemi', 'Sadece hayali varlıkların çizildiğini', 'Hayvanat bahçesi kurulduğunu'],
          en: ['The value Seljuk art placed on nature and wildlife', 'Only imaginary creatures were drawn', 'A zoo was established']
        },
        correctIndex: 0,
        hint: {
          tr: 'Doğadaki gerçek canlıların gözlemlenip sanata aktarılmasını düşün.',
          en: 'Think about observing real Anatolian wildlife and turning it into art.'
        }
      },
      {
        question: {
          tr: 'Bu figür hangi tematik galeride yer almaktadır?',
          en: 'In which thematic gallery is this figure placed?'
        },
        options: {
          tr: ['Anadolu Doğası ve Bereket', 'Saray ve Kudret', 'Mitoloji'],
          en: ['Anatolian Nature and Abundance', 'Palace and Power', 'Mythology']
        },
        correctIndex: 0,
        hint: {
          tr: 'Doğada yaşayan gerçek bir Anadolu hayvanıdır.',
          en: 'It is a real animal living in Anatolian nature.'
        }
      },
      {
        question: {
          tr: 'Kubadabad çinileri kaç köşeli yıldız formundadır?',
          en: 'How many points do the Kubadabad star tiles have?'
        },
        options: {
          tr: ['8 köşeli', '5 köşeli', '6 köşeli'],
          en: ['8-pointed', '5-pointed', '6-pointed']
        },
        correctIndex: 0,
        hint: {
          tr: 'Selçuklu yıldızının klasik köşe sayısını say.',
          en: 'Count the classic points of a Seljuk star.'
        }
      }
    ]
  },
  {
    id: 'av-kopegi',
    image: '/images/tiles/av-kopegi.png',
    category: 'doga',
    title: { tr: 'Av Köpeği (Tazı)', en: 'Hunting Hound' },
    symbolTag: { tr: 'Sadakat ve Dikkat', en: 'Loyalty and Vigilance' },
    shortDesc: {
      tr: 'İnce gövdesi ve tetikte duruşuyla dostluğu, iz sürmeyi ve koruyuculuğu anlatan çinidir. Çevresini saran bitkisel kıvrımlar ve yukarı kıvrılan kuyruk dengesi, Beyşehir ormanlarındaki sürek avlarının canlı atmosferini yansıtır.',
      en: 'A tile depicting friendship, tracking, and vigilance with its slender body and alert stance. Surrounding floral scrolls and an upward-curling tail evoke the lively atmosphere of royal hunts in the Beyşehir woods.'
    },
    story: {
      tr: 'Beyşehir Gölü kıyısındaki ormanlarda sürek avı başladığında keskin gözlerimle kafileye yol gösteren Av Köpeği’yim! Sultanın av gezilerinde sadık bir yol arkadaşıydım; çini ustası beni tetikte duruşum ve etrafımı saran bahar dallarıyla ölümsüzleştirerek dostluğun sembolü kıldı.',
      en: 'When royal hunts began in the woods along Lake Beyşehir, I was the sharp-eyed Hunting Hound leading the retinue! Immortalized in an alert stance framed by spring vines, I stand as a lasting symbol of loyalty and vigilance.'
    },
    dominantColors: ['patlican-moru', 'firuze'],
    hotspots: [
      {
        id: 'kopek-govde',
        x: 52,
        y: 50,
        label: { tr: 'İnce ve Çevik Tazı Formu', en: 'Slender & Agile Hound Form' },
        detail: {
          tr: 'Kavisli bel yapısı, tazının hızını ve av sırasındaki atik hareket kabiliyetini yansıtır.',
          en: 'The arched torso captures the hound’s speed and agility during royal hunts.'
        }
      },
      {
        id: 'kopek-kuyruk',
        x: 70,
        y: 42,
        label: { tr: 'Kıvrımlı Kuyruk Dengesi', en: 'Curled Tail Balance' },
        detail: {
          tr: 'Yukarı doğru kıvrılan kuyruk, 8 köşeli yıldızın geometrik boşluğunu estetik biçimde tamamlar.',
          en: 'The upward-curling tail aesthetically balances the geometry of the 8-pointed star.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Av Köpeği (Tazı) figürü hangi insani değeri temsil eder?',
          en: 'Which human value does the Hunting Hound figure represent?'
        },
        options: {
          tr: ['Sadakat, dostluk ve dikkat', 'Tembellik', 'Unutkanlık'],
          en: ['Loyalty, friendship, and vigilance', 'Laziness', 'Forgetfulness']
        },
        correctIndex: 0,
        hint: {
          tr: 'Yol arkadaşlığı ve tetikte bekleyişini düşün.',
          en: 'Think about companionship and alert watchfulness.'
        }
      },
      {
        question: {
          tr: 'Av Köpeği çinisinde arka plan bitkisel desenleri neyi ifade eder?',
          en: 'What do the floral background patterns in the Hunting Hound tile represent?'
        },
        options: {
          tr: ['Doğal av ortamını ve bahçeleri', 'Deniz dalgalarını', 'Bulutları'],
          en: ['Natural hunting grounds and gardens', 'Sea waves', 'Clouds']
        },
        correctIndex: 0,
        hint: {
          tr: 'Figürün etrafındaki yaprak ve dal kıvrımlarına bak.',
          en: 'Look at the leaves and vines around the figure.'
        }
      },
      {
        question: {
          tr: 'Bu eser hangi yüzyıla aittir?',
          en: 'To which century does this artifact belong?'
        },
        options: {
          tr: ['13. yüzyıl', '19. yüzyıl', '10. yüzyıl'],
          en: ['13th century', '19th century', '10th century']
        },
        correctIndex: 0,
        hint: {
          tr: 'Anadolu Selçuklu Devleti’nin en parlak dönemi (1200’lü yıllar).',
          en: 'The golden age of the Anatolian Seljuk State (1200s).'
        }
      }
    ]
  },
  {
    id: 'kanatli-sfenks',
    image: '/images/tiles/kanatli-sfenks.png',
    category: 'mitoloji',
    title: { tr: 'Kanatlı Sfenks', en: 'Winged Sphinx' },
    symbolTag: { tr: 'Bilgelik ve Gizem', en: 'Wisdom and Mystery' },
    shortDesc: {
      tr: 'İnsan başlı, aslan gövdeli ve kanatlı yapısıyla aklı ve fiziksel gücü birleştiren koruyucu mitolojik figürdür. Orta Asya ve Ön Asya sanat geleneklerinin Anadolu Selçuklu potasındaki sentezini temsil eder.',
      en: 'A protective mythical figure uniting intellect and physical strength with a human head, lion body, and wings. It represents the synthesis of Central and Western Asian art traditions in Anatolian Seljuk culture.'
    },
    story: {
      tr: 'İnsan başımla düşünen aklı ve bilgeliği, aslan gövdemle sarsılmaz cesareti, kanatlarımla ise göksel özgürlüğü tek bedende birleştiririm. Kubadabad’ın kemerli duvarlarında nöbet tutarken, içeri adım atan herkese akıl ile güç birleştiğinde kötülüklerin barınamayacağını hatırlatan gizemli bir bekçiyim.',
      en: 'I unite human intellect and wisdom, the lion’s courage, and celestial wings within one form. Standing watch on Kubadabad’s arched walls, I remind every guest that where wisdom meets strength, no harm can endure.'
    },
    dominantColors: ['firuze', 'siyah'],
    hotspots: [
      {
        id: 'sfenks-kanat',
        x: 56,
        y: 44,
        label: { tr: 'Gövdeden Yükselen Kanatlar', en: 'Wings Rising from the Torso' },
        detail: {
          tr: 'Aslan gövdesine eklenen kanatlar, bu varlığın göksel koruyucu niteliğini ve sınır tanımaz gücünü anlatır.',
          en: 'Wings added to the lion body denote its celestial guardianship and boundless strength.'
        }
      },
      {
        id: 'sfenks-bas',
        x: 36,
        y: 32,
        label: { tr: 'Bilgelik Simgesi İnsan Başı', en: 'Human Head of Wisdom' },
        detail: {
          tr: 'Fiziksel gücün tek başına yetmeyeceğini, asıl kudretin akıl ve bilgelikle birleşince doğduğunu simgeler.',
          en: 'Symbolizes that raw strength becomes true power only when guided by intellect and wisdom.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Kanatlı Sfenks hangi üç özelliğin birleşiminden oluşur?',
          en: 'Of which three features is the Winged Sphinx composed?'
        },
        options: {
          tr: ['İnsan başı, aslan gövdesi ve kanatlar', 'Kartal başı, balık gövdesi ve boynuz', 'At başı, kaplumbağa kabuğu ve kuyruk'],
          en: ['Human head, lion body, and wings', 'Eagle head, fish body, and horns', 'Horse head, turtle shell, and tail']
        },
        correctIndex: 0,
        hint: {
          tr: 'Akıl, cesaret ve uçma yeteneğini simgeleyen üç parçayı hatırla.',
          en: 'Recall the three parts representing intellect, courage, and flight.'
        }
      },
      {
        question: {
          tr: 'Sfenks figürünün insan başı neyi simgeler?',
          en: 'What does the human head of the Sphinx symbolize?'
        },
        options: {
          tr: ['Aklı ve bilgeliği', 'Hızlı koşmayı', 'Yüzmeyi'],
          en: ['Intellect and wisdom', 'Fast running', 'Swimming']
        },
        correctIndex: 0,
        hint: {
          tr: 'İnsanı diğer canlılardan ayıran düşünme gücünü düşün.',
          en: 'Think of the reasoning power unique to humans.'
        }
      },
      {
        question: {
          tr: 'Kanatlı Sfenks saray mimarisinde hangi amaçla kullanılmıştır?',
          en: 'For what purpose was the Winged Sphinx used in palace architecture?'
        },
        options: {
          tr: ['Koruyucu tılsım ve bekçi sembolü olarak', 'Yön tabelası olarak', 'Takvim olarak'],
          en: ['As a protective talisman and guardian symbol', 'As a road sign', 'As a calendar']
        },
        correctIndex: 0,
        hint: {
          tr: 'Hikâyede saray duvarlarında nasıl bir görev üstlendiğini söylüyordu?',
          en: 'What role did it say it played on the palace walls?'
        }
      }
    ]
  },
  {
    id: 'tacli-harpi',
    image: '/images/tiles/tacli-harpi.png',
    category: 'saray',
    title: { tr: 'Taçlı Harpi', en: 'Crowned Harpy' },
    symbolTag: { tr: 'Hükümdarlık ve Zarafet', en: 'Sovereignty and Grace' },
    shortDesc: {
      tr: 'Başındaki üç dilimli Selçuklu tacıyla saray soyluluğunu ve sanatsal inceliği temsil eden yıldız çinidir. Kobalt mavisi ve patlıcan morunun dengeli uyumu, figüre hem masalsı bir hafiflik hem de aristokrat bir saygınlık kazandırır.',
      en: 'A star tile representing royal nobility and artistic refinement with its three-lobed Seljuk crown. Balanced cobalt blue and aubergine glazes give the figure both mythical lightness and aristocratic dignity.'
    },
    story: {
      tr: 'Başımdaki üç dilimli Selçuklu tacıyla sarayın en zarif sakinlerinden biriyim. Nakkaş beni çizerken ne yalnızca bir kuşa ne de insana benzetti; gökyüzünde süzülen bir kuşun hafifliğini hükümdarlık makamının saygınlığıyla buluşturarak sanat inceliğinin sessiz tanığı kıldı.',
      en: 'Wearing my three-lobed Seljuk crown, I am one of the palace’s most graceful residents. Uniting avian lightness with royal dignity, the illuminator made me a timeless witness to Seljuk artistic refinement.'
    },
    dominantColors: ['kobalt', 'patlican-moru'],
    hotspots: [
      {
        id: 'tac-detay',
        x: 44,
        y: 22,
        label: { tr: 'Üç Dilimli Selçuklu Tacı', en: 'Three-Lobed Seljuk Crown' },
        detail: {
          tr: 'Başındaki bu özel taç, figürü sıradan bir mitolojik kuştan ayırarak doğrudan saray soyluluğuna bağlar.',
          en: 'This distinct crown distinguishes the figure from an ordinary mythical bird, linking it to royalty.'
        }
      },
      {
        id: 'tac-kanat',
        x: 62,
        y: 48,
        label: { tr: 'Süslü Kanat ve Kuyruk İşlemesi', en: 'Ornate Wing & Tail Detailing' },
        detail: {
          tr: 'Kobalt ve patlıcan morunun uyumu, kanat tüylerine derinlik ve hareket kazandırır.',
          en: 'The harmony of cobalt and aubergine purple gives depth and motion to the wing feathers.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Taçlı Harpi’yi diğer kuş figürlerinden ayıran en belirgin detay nedir?',
          en: 'What is the most distinctive detail separating the Crowned Harpy from other bird figures?'
        },
        options: {
          tr: ['Başındaki üç dilimli Selçuklu tacı', 'Elinde kılıç tutması', 'Gözlük takması'],
          en: ['The three-lobed Seljuk crown on its head', 'Holding a sword', 'Wearing glasses']
        },
        correctIndex: 0,
        hint: {
          tr: 'Figürün ismindeki ilk kelimeye dikkat et.',
          en: 'Pay attention to the first word in the figure’s name.'
        }
      },
      {
        question: {
          tr: 'Taçlı Harpi figürü hangi değerleri bir araya getirir?',
          en: 'Which values does the Crowned Harpy unite?'
        },
        options: {
          tr: ['Hükümdarlık saygınlığı ve sanatsal zarafet', 'Tarımsal üretim', 'Denizcilik'],
          en: ['Royal dignity and artistic grace', 'Agricultural production', 'Seafaring']
        },
        correctIndex: 0,
        hint: {
          tr: 'Taç ve kuş zarafetinin birleşimini düşün.',
          en: 'Think about the combination of a crown and avian grace.'
        }
      },
      {
        question: {
          tr: 'Selçuklu çinilerindeki insan yüzü tasvirlerinin genel özelliği nedir?',
          en: 'What is the general characteristic of human face depictions in Seljuk tiles?'
        },
        options: {
          tr: ['Dolgun yanaklı, badem gözlü "Ay Yüzlü" üslup', 'Soyut çizgiler', 'Profil portreler'],
          en: ['Full-cheeked, almond-eyed "Moon-Faced" style', 'Abstract lines', 'Profile portraits']
        },
        correctIndex: 0,
        hint: {
          tr: 'Selçuklu minyatür ve çinilerindeki geleneksel yüz güzelliği anlayışı.',
          en: 'The traditional Seljuk beauty ideal seen in tiles and miniatures.'
        }
      }
    ]
  }
];