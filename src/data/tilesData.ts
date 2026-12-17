import type { MineralItem, TileItem } from '../types';

export const MINERALS_DATA: MineralItem[] = [
  {
    id: 'firuze',
    name: { tr: 'Geleneksel Saray Tonu', en: 'Traditional Palace Hue' },
    colorName: { tr: 'Turkuaz (Firuze)', en: 'Turquoise' },
    hex: '#0d9488',
    origin: {
      tr: 'Kubadabad çinilerinde gökyüzünü, Beyşehir Gölü’nün berrak suyunu ve huzuru yansıtan karakteristik renktir.',
      en: 'A signature hue in Kubadabad tiles reflecting the sky, the clear waters of Lake Beyşehir, and serenity.'
    },
    story: {
      tr: 'Selçuklu saraylarının vazgeçilmez rengidir; gökyüzünü, suyu ve huzuru simgeler.',
      en: 'The signature color of Seljuk palaces, symbolizing the sky, water, and serenity.'
    }
  },
  {
    id: 'kobalt',
    name: { tr: 'Ana Figür Dolgu Rengi', en: 'Primary Figure Fill Hue' },
    colorName: { tr: 'Kobalt Mavisi (Lacivert)', en: 'Cobalt Blue' },
    hex: '#1e3a8a',
    origin: {
      tr: 'Yıldız çinilerdeki kartal, kuş, at, pars ve tazı gibi ana figürlerin gövdesinde yoğun biçimde kullanılan derin mavidir.',
      en: 'A deep blue widely used for main figures such as eagles, birds, horses, leopards, and hounds on star tiles.'
    },
    story: {
      tr: 'Sonsuzluğu, derinliği ve hükümdarlık asaletini anlatan en güçlü çini rengidir.',
      en: 'The strongest tile hue representing infinity, depth, and royal nobility.'
    }
  },
  {
    id: 'patlican-moru',
    name: { tr: 'Vurgu ve Detay Tonu', en: 'Accent & Detail Hue' },
    colorName: { tr: 'Patlıcan Moru', en: 'Aubergine Purple' },
    hex: '#581c87',
    origin: {
      tr: 'Tasmalı Pars’ın tasması, meyve motifleri ve figür vurgularında kompozisyona derinlik katan özgün saray tonudur.',
      en: 'A distinctive palace tone adding richness to details such as collars, fruit motifs, and figure accents.'
    },
    story: {
      tr: 'Kubadabad figürlerine gizem ve zenginlik katan nadir saray tonudur.',
      en: 'A rare palace tone adding mystery and richness to Kubadabad figures.'
    }
  },
  {
    id: 'siyah',
    name: { tr: 'Dış Hat ve Desen Çizgisi', en: 'Outline & Pattern Contour' },
    colorName: { tr: 'Çini Siyahı (Kontür)', en: 'Tile Black (Contour)' },
    hex: '#1c1917',
    origin: {
      tr: 'Figürlerin dış çizgilerini, yüz ifadelerini ve zemindeki rumi kıvrımlarını netleştiren temel kontür rengidir.',
      en: 'The essential contour color defining figure outlines, facial features, and background rumi scrolls.'
    },
    story: {
      tr: 'Figürlerin keskin hatlarını çizen ve kompozisyona netlik kazandıran çizgi iskeletidir.',
      en: 'The linear skeleton that draws crisp figure outlines and gives clarity to the composition.'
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
      tr: 'Anadolu Selçuklu sanatının en güçlü hükümdarlık ve koruyuculuk sembollerinden biri olan Çift Başlı Kartal, sekiz köşeli yıldızın merkezine eksensel simetriyle işlenmiştir. Göğsündeki madalyonda yer alan "Es-Sultan" yazısı, bu çininin Sultan I. Alâeddin Keykubad’ın yaptırdığı Kubadabad Sarayı’nda hükümdarlık simgesi olarak kullanıldığını gösterir.',
      en: 'One of the foremost emblems of royal sovereignty and protection in Anatolian Seljuk art, the Double-Headed Eagle is composed in axial symmetry at the center of the eight-pointed star. The "Es-Sultan" inscription on its chest links the tile directly to sultanic authority in Kubadabad Palace, built under Sultan Alaeddin Keykubad I.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Adalet, Koruyuculuk ve Vatanseverlik', en: 'Justice, Protection & Patriotism' },
      historicalMemory: {
        tr: 'Anadolu Selçuklu devlet anlayışında kudret, yalnızca üstünlük değil ülkeyi adalet ve güven içinde koruma sorumluluğu olarak görülmüştür. Somut çininin ardındaki bu somut olmayan tarihî hafıza, bugün de ortak yurdu koruma ve toplumsal sorumluluk bilincini besler.',
        en: 'In Anatolian Seljuk statecraft, power meant the responsibility to guard the realm with justice and peace. Beyond the physical tile, this intangible historical memory nurtures civic responsibility and stewardship today.'
      }
    },
    story: {
      tr: 'Ben Kubadabad Sarayı’nın duvarlarından Beyşehir Gölü’nün ufuklarını gözleyen Çift Başlı Kartal’ım! Bir başım doğudan doğan güneşi, diğer başım batıya uzanan yolları kollar; kanatlarımı açtığımda sarayın üzerine sarsılmaz bir koruyuculuk gölgesi düşer. Ustalar göğsümün tam ortasına "Es-Sultan" unvanını işlerken, kobalt ve firuze tonlarıyla beni hükümdarlığın koruyucu simgesi kıldılar.',
      en: 'I am the Double-Headed Eagle watching the horizons of Lake Beyşehir from the walls of Kubadabad Palace! One head watches the East while the other guards the West, symbolizing vigilance and protection over the realm. Bearing the title "Es-Sultan" upon my chest in deep cobalt and turquoise, I stand as a royal emblem.'
    },
    dominantColors: ['kobalt', 'firuze', 'siyah'],
    hotspots: [
      {
        id: 'kartal-yazi',
        x: 50,
        y: 52,
        label: { tr: 'Göğüsteki "Es-Sultan" Yazısı', en: '"Es-Sultan" Inscription' },
        detail: {
          tr: 'Kartalın göğsündeki madalyonda yer alan Arapça "Es-Sultan" ibaresi, eserin Anadolu Selçuklu hükümdarlık ikonografisiyle doğrudan bağını gösterir.',
          en: 'The Arabic "Es-Sultan" inscription on the eagle’s chest medallion highlights its direct connection to Anatolian Seljuk royal iconography.'
        }
      },
      {
        id: 'kartal-bas',
        x: 50,
        y: 26,
        label: { tr: 'Doğu ve Batıya Bakan İki Baş', en: 'Two Heads Facing East & West' },
        detail: {
          tr: 'İki farklı yöne bakan başlar, Selçuklu ikonografisinde doğu ve batı üzerindeki hâkimiyeti, uyanıklığı ve koruyucu kudreti simgeler.',
          en: 'Heads facing opposite directions symbolize dominion over East and West, vigilance, and protective power in Seljuk iconography.'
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
      tr: 'Kobalt mavisi gövdesi ve aşağı doğru iki kol halinde uzanıp uçlarında kıvrılan uzun kuyruğuyla zarafeti yansıtan kuş figürüdür. İki yanından simetrik biçimde yükselen yapraklı dallar ve patlıcan moru yuvarlak meyveler, Selçuklu saray bahçelerinin dinginliğini yıldız çerçevesine taşır.',
      en: 'A graceful cobalt-blue bird distinguished by its twin long tail feathers curling at the tips. Framed symmetrically by leafy branches bearing aubergine-purple fruit globes, it brings the serenity of Seljuk palace gardens into the eight-pointed star.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Sevgi, Sabır ve Estetik Duyarlılık', en: 'Love, Patience & Aesthetic Sensitivity' },
      historicalMemory: {
        tr: 'Selçuklu kültürel belleğinde zarafet ve güzellik anlayışı, iyilik ve kalıcı değerlerle birlikte düşünülmüştür. Sözlü ve görsel hafızada yaşayan cennet kuşu imgesi, bugün öğrencilere incelik, sabır ve güzelliğe saygı değerlerini hatırlatır.',
        en: 'In Seljuk cultural memory, grace and beauty were intertwined with goodness and enduring values. Kept alive in visual and oral heritage, the bird of paradise reminds students of gentleness, patience, and respect for beauty.'
      }
    },
    story: {
      tr: 'Beyşehir Gölü’nün sabah rüzgârı saray pencerelerinden içeri süzüldüğünde, kobalt mavisi tüylerim ve iki yanımdaki meyveli bahar dalları suyun üzerindeki ışık oyunlarına karışırdı. Selçuklu ustaları beni zarafetin ve cennet bahçelerinin habercisi olarak yıldızın tam kalbine işledi; kıvrımlı kuyruğumla yüzyıllardır güzelliğin ölümsüzlüğünü fısıldarım.',
      en: 'When the morning breeze of Lake Beyşehir drifted through palace windows, my cobalt-blue plumage and flanking fruited branches mingled with sunlight on the water. Set at the heart of the star by Seljuk masters, my curling twin tail whispers across the centuries that grace endures.'
    },
    audioUrl: { tr: '/audio/tiles/tavus-kusu.mp4' },
    dominantColors: ['kobalt', 'patlican-moru', 'siyah'],
    hotspots: [
      {
        id: 'tavus-kuyruk',
        x: 47,
        y: 78,
        label: { tr: 'Kıvrımlı Uzun Kuyruk Tüyleri', en: 'Curving Twin Tail Feathers' },
        detail: {
          tr: 'İki kol halinde aşağı uzanıp uçlarında zarifçe kıvrılan kobalt mavisi kuyruk, sekiz köşeli yıldızın alt ucuna kusursuz bir ritimle oturur.',
          en: 'Two long cobalt tail plumes curving gracefully at the tips fit the lower point of the eight-pointed star with rhythmic precision.'
        }
      },
      {
        id: 'tavus-dallar',
        x: 27,
        y: 48,
        label: { tr: 'Meyveli Simetrik Bahar Dalları', en: 'Symmetrical Fruited Branches' },
        detail: {
          tr: 'Kuşu iki yandan çevreleyen yapraklı dallar ve patlıcan moru yuvarlak meyveler, saray bahçelerindeki bereketi ve huzuru simgeler.',
          en: 'Leafy branches and aubergine-purple fruit motifs framing both sides of the bird symbolize the abundance and peace of palace gardens.'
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
      tr: 'Boynundaki geniş patlıcan moru tasmasıyla Selçuklu saraylarındaki av kültürünü ve hükümdara bağlılığı anlatan nadir figürdür. Derin kobalt mavisi gövdesi, arka bacağının ardından kıvrılan kuyruğu ve zemini saran ince rumi dalları esere hem asalet hem de ritmik bir denge kazandırır.',
      en: 'A rare figure depicting Seljuk palace hunting culture and loyalty to the ruler with its broad aubergine-purple collar. Its deep cobalt body, tail curving behind the hind leg, and delicate rumi background scrolls lend both nobility and rhythmic balance.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Öz Denetim ve Sorumluluk', en: 'Self-Control & Responsibility' },
      historicalMemory: {
        tr: 'Boynundaki tasma, Selçuklu saray av geleneğinin ötesinde disiplinle yönlendirilmiş gücü simgeler. Bu somut olmayan tarihî anlam, gerçek gücün taşkınlıkla değil öz denetim ve sorumluluk bilinciyle değer kazandığını anlatır.',
        en: 'Beyond court hunting traditions, the collar symbolizes disciplined strength. This intangible historical layer teaches that true power gains meaning through self-control and responsibility.'
      }
    },
    story: {
      tr: 'Toros Dağları’nın sarp kayalıklarından gelip sarayın çevik ve asil avcısı Tasmalı Pars oldum! Boynumdaki geniş patlıcan moru tasma bir esaret değil; vahşi gücümün bilgelik ve sadakatle dizginlendiğini gösterir. Sultanın av törenlerinde en önde yürür, kobalt mavisi silüetim ve etrafımı saran rumi kıvrımlarla saray duvarlarında asaleti temsil ederim.',
      en: 'Coming from the rugged cliffs of the Taurus Mountains, I became the agile and noble Collared Leopard of the palace! The broad aubergine-purple collar around my neck is no chain, but proof that wild strength is elevated by wisdom and loyalty in the Sultan’s royal hunts.'
    },
    dominantColors: ['kobalt', 'patlican-moru', 'siyah'],
    hotspots: [
      {
        id: 'pars-tasma',
        x: 38,
        y: 38,
        label: { tr: 'Patlıcan Moru Saray Tasması', en: 'Aubergine-Purple Palace Collar' },
        detail: {
          tr: 'Bu geniş patlıcan moru tasma, Selçuklu saray av kültüründe evcilleştirilip eğitilen pars geleneğini ve hükümdara bağlılığı yansıtır.',
          en: 'This broad aubergine-purple collar reflects the Seljuk court hunting tradition of tamed leopards and loyalty to the ruler.'
        }
      },
      {
        id: 'pars-kuyruk',
        x: 68,
        y: 72,
        label: { tr: 'Kıvrılan Kuyruk ve Rumi Zemin', en: 'Curving Tail & Rumi Scrolls' },
        detail: {
          tr: 'Arka bacakların arasından aşağı doğru kıvrılan kuyruk ile zemini dolduran ince siyah yaprak kıvrımları yıldız formunu dengeler.',
          en: 'The tail curving down behind the hind legs and fine black leafy scrolls balance the geometry of the star frame.'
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
      tr: 'Merkezden yükselip tepesinde kobalt mavisi bir kadehten açılan iri palmet tacıyla taçlanan Hayat Ağacı, iki yanında karşılıklı duran kobalt mavisi kuşlarla mutlak simetri içinde işlenmiştir. Yapraklı dalları ve koyu meyve tomurcuklarıyla doğaya saygıyı, bereketi ve evrensel düzeni özetler.',
      en: 'Rising along the central axis to a bold palmette crown emerging from a cobalt-blue chalice, this Tree of Life is flanked in strict symmetry by twin facing cobalt-blue birds. Its leafy sprigs and dark fruit buds celebrate abundance and cosmic order.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Saygı, Sevgi ve Çevre Sorumluluğu', en: 'Respect, Love & Environmental Responsibility' },
      historicalMemory: {
        tr: 'Orta Asya’dan Anadolu’ya sözlü gelenek ve inanç dünyasıyla taşınan Hayat Ağacı, insanın doğayla kurduğu köklü bağın somut olmayan tarihî tanığıdır. Bugün doğaya saygı, canlıları koruma ve plastik atıkları azaltma bilinciyle yaşar.',
        en: 'Carried from Central Asia to Anatolia through oral traditions and cosmology, the Tree of Life bears intangible historical witness to humanity’s bond with nature, inspiring environmental stewardship today.'
      }
    },
    story: {
      tr: 'Köklerim yıldızın alt ucundan filizlenir, yapraklı dallarım ve koyu meyve tomurcuklarımla göğe yükselerek tepedeki iri palmet çiçeğinde açılırım. İki yanımda karşılıklı nöbet tutan kobalt mavisi kuşlarla birlikte yer ile gök arasındaki dengeyi, bereketi ve yaşamın hiç kesilmeyen döngüsünü anlatırım.',
      en: 'Sprouting from the lower point of the star, my leafy sprigs and dark fruit buds rise toward a bold palmette crown at the summit. Flanked by twin cobalt-blue guardian birds, I tell of balance between earth and sky, abundance, and the unbroken cycle of life.'
    },
    audioUrl: { tr: '/audio/tiles/hayat-agaci.mp4' },
    dominantColors: ['kobalt', 'siyah', 'patlican-moru'],
    hotspots: [
      {
        id: 'agac-tac',
        x: 50,
        y: 24,
        label: { tr: 'Palmet Tacı ve Kobalt Kadeh', en: 'Palmette Crown & Cobalt Chalice' },
        detail: {
          tr: 'Ağacın zirvesinde kobalt mavisi kadehten açılan iri siyah palmet çiçeği, gökyüzüne uzanan yaşam enerjisini ve bereketi simgeler.',
          en: 'The bold black palmette blooming from a cobalt chalice at the summit symbolizes skyward vitality and abundance.'
        }
      },
      {
        id: 'agac-kuslar',
        x: 26,
        y: 52,
        label: { tr: 'Ağacı Bekleyen İkiz Kuşlar', en: 'Symmetrical Guardian Birds' },
        detail: {
          tr: 'Hayat ağacının iki yanına ayna simetrisiyle yerleştirilen uzun kuyruklu kobalt mavisi kuşlar, doğadaki uyumu ve cennet bahçelerinin koruyuculuğunu temsil eder.',
          en: 'Mirrored long-tailed cobalt-blue birds flanking the tree symbolize natural harmony and guardianship of paradise gardens.'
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
          tr: 'Anadolu Selçuklu çinilerinde Hayat Ağacı genellikle ne ile birlikte tasvir edilir?',
          en: 'What is often depicted alongside the Tree of Life in Seljuk tiles?'
        },
        options: {
          tr: ['İki yanında duran simetrik kuşlar', 'Yelkenli gemiler', 'Saat kuleleri'],
          en: ['Symmetrical birds flanking the tree', 'Sailing ships', 'Clock towers']
        },
        correctIndex: 0,
        hint: {
          tr: 'Ağacın iki yanındaki kanatlı canlılara bak.',
          en: 'Look at the winged creatures flanking the tree.'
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
    intangibleHeritage: {
      coreValue: { tr: 'Dostluk, Azim ve Sorumluluk', en: 'Friendship, Perseverance & Responsibility' },
      historicalMemory: {
        tr: 'Bozkır kültüründen Anadolu’ya uzanan at sevgisi, Türk tarihinin en köklü somut olmayan yaşam geleneklerinden biridir. Yol arkadaşlığı, cesaret ve hedefe kararlılıkla ilerleme değerlerini bugünün gençlerine aktarır.',
        en: 'Reverence for the horse is one of the oldest living traditions carried from the steppes to Anatolia, passing down values of companionship, courage, and perseverance.'
      }
    },
    story: {
      tr: 'Orta Asya bozkırlarından Anadolu yaylalarına uzanan yolculukta rüzgârı yelelerimde taşıyan Koşan At’ım! Çini sanatçısı beni sekiz köşeli yıldızın içine yerleştirirken durgun bir heykel gibi değil, rüzgârla yarışan bir adımın tam ortasında yakaladı. Bakışlarımdaki canlılık, Anadolu’nun bitmeyen enerjisidir.',
      en: 'From the steppes of Central Asia to the plateaus of Anatolia, I am the Galloping Horse carrying the wind in my mane! Captured mid-stride racing the wind, I bring the freedom of the steppes and swiftness to the palace walls.'
    },
    audioUrl: { tr: '/audio/tiles/kosan-at.mp4' },
    dominantColors: ['kobalt', 'siyah', 'patlican-moru'],
    hotspots: [
      {
        id: 'at-bacak',
        x: 34,
        y: 66,
        label: { tr: 'Dörtnala Hareket Duruşu', en: 'Galloping Leg Posture' },
        detail: {
          tr: 'Ön ayakların havaya kalkışı, durağan bir yüzeyde bile güçlü bir hız ve ilerleme hissi yaratır.',
          en: 'Raised forelegs create a vivid sense of speed and forward momentum even on static ceramic.'
        }
      },
      {
        id: 'at-yele',
        x: 47,
        y: 38,
        label: { tr: 'Taramalı Yele ve Başlık Çizgileri', en: 'Hatched Mane & Bridle Lines' },
        detail: {
          tr: 'Boyun boyunca uzanan ritmik yele taramaları ve başlık detayları, Selçuklu çizgi ustalığının en zarif örneklerindendir.',
          en: 'Rhythmic hatched strokes along the mane and bridle showcase the precision of Seljuk brushwork.'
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
          tr: 'Kubadabad Sarayı çinilerinde en sık öne çıkan geleneksel renk paleti hangisidir?',
          en: 'Which traditional color palette stands out most in Kubadabad Palace tiles?'
        },
        options: {
          tr: ['Turkuaz, kobalt mavisi ve patlıcan moru', 'Parlak pembe ve neon yeşil', 'Yalnızca gri ve gümüş'],
          en: ['Turquoise, cobalt blue, and aubergine purple', 'Bright pink and neon green', 'Only gray and silver']
        },
        correctIndex: 0,
        hint: {
          tr: 'Sergideki yıldız çinilerin ortak renk tonlarını hatırla.',
          en: 'Recall the signature hues shared across the star tiles in the exhibition.'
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
      tr: 'Sanat tarihinde siren (harpi) olarak adlandırılan insan başlı kuş figürü ile etrafındaki balıkların bir arada işlendiği özgün kompozisyondur. Dolgun yanaklı, badem gözlü "Ay Yüzlü" Selçuklu portre üslubunu ve Beyşehir Gölü kıyısındaki sarayın bereketli su kültürünü bir araya getirir.',
      en: 'A distinctive composition combining a human-headed bird—known in art history as a siren (harpy)—with surrounding fishes. It unites the classic moon-faced Seljuk portrait ideal with the abundant lakefront culture of Lake Beyşehir.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Yardımseverlik, Şükür ve Doğaya Saygı', en: 'Benevolence, Gratitude & Respect for Nature' },
      historicalMemory: {
        tr: 'Beyşehir Gölü’nün bereketini simgeleyen balıklar ile masalsı kuş figürünün bir aradalığı, Selçuklu toplumunun yaşadığı coğrafyaya duyduğu saygıyı ve şükür kültürünü yansıtır. Su kaynaklarını koruma ve paylaşma değerini hatırlatır.',
        en: 'Combining the abundant fishes of Lake Beyşehir with a mythical bird reflects Seljuk gratitude toward their natural environment, highlighting conservation and sharing.'
      }
    },
    story: {
      tr: 'Ben gökyüzünün masalsı yolcusu Harpi, etrafımdakiler ise Beyşehir Gölü’nün bereketli balıkları! Sarayımız göl kıyısında kurulduğu için suyun bolluğu ile göğün bilgeliği benim yıldızımda buluştu. Ay yüzlü tebessümümle, doğanın cömertliğine duyulan şükrü yüzyıllar ötesine taşırım.',
      en: 'I am the mythical Harpy of the sky, surrounded by the abundant fishes of Lake Beyşehir! Because our palace stood beside the lake, water’s bounty and sky’s wisdom meet within my star, carrying gratitude across the centuries.'
    },
    dominantColors: ['kobalt', 'siyah'],
    hotspots: [
      {
        id: 'harpi-balik',
        x: 25,
        y: 39,
        label: { tr: 'Beyşehir Gölü Balıkları', en: 'Fishes of Lake Beyşehir' },
        detail: {
          tr: 'Figürün sol üstünde ve sağ altında kıvrılan iki büyük balık, sarayın hemen önündeki Beyşehir Gölü’nün bolluğunu ve su yaşamını yansıtır.',
          en: 'Two large fishes curving at the upper left and lower right reflect the abundance of Lake Beyşehir right beside the palace.'
        }
      },
      {
        id: 'harpi-yuz',
        x: 49,
        y: 26,
        label: { tr: 'Ay Yüzlü Selçuklu Portresi', en: 'Moon-Faced Seljuk Portrait' },
        detail: {
          tr: 'Dolgun yanaklar, badem gözler ve başındaki taç, 13. yüzyıl Selçuklu insan tasvirinin karakteristik güzellik anlayışıdır.',
          en: 'Full cheeks, almond eyes, and a crowned head represent the classic 13th-century Seljuk beauty ideal.'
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
      }
    ]
  },
  {
    id: 'insan-yuzlu-gunes',
    image: '/images/tiles/insan-yuzlu-gunes.png',
    category: 'mitoloji',
    title: { tr: 'İnsan Yüzlü Güneş', en: 'Human-Faced Sun' },
    symbolTag: { tr: 'Işık ve Evrensel Düzen', en: 'Light and Cosmic Order' },
    shortDesc: {
      tr: 'Sekiz köşeli yıldızın tam merkezine yerleştirilen güneş kursu içinde badem gözlü, yanakları benekli ve kıvrık zülüflü "Ay Yüzlü" Selçuklu portresi yer alır. Dilimli halesi ve yıldız uçlarına doğru uzanan çiftli ışın demetleriyle göksel aydınlığı, yaşam enerjisini ve kozmik düzeni simgeler.',
      en: 'Set at the heart of the eight-pointed star, this solar disc frames a classic almond-eyed, cheek-freckled "Moon-Faced" Seljuk portrait with curling side locks. Its scalloped halo and paired radiating rays symbolize celestial light, vitality, and cosmic order.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Dürüstlük, Aydınlık ve Adalet', en: 'Honesty, Clarity & Justice' },
      historicalMemory: {
        tr: 'Güneşin dingin bir insan yüzüyle betimlenmesi, 13. yüzyıl Anadolu Selçuklu düşünce dünyasında ışığın, açıklığın ve kozmik düzenin simgesidir. Bu somut olmayan düşünce mirası, dürüstlük ve toplumsal uyum değerlerini yansıtır.',
        en: 'Portraying the sun as a serene human face expresses 13th-century Seljuk ideals of illumination and cosmic harmony, symbolizing honesty, clarity, and fairness.'
      }
    },
    story: {
      tr: 'Ben Kubadabad Sarayı’nın duvarlarından etrafa ışık ve sıcaklık saçan İnsan Yüzlü Güneş’im! Selçuklu çini sanatçıları güneşi yalnızca gökteki bir ateş küresi değil, hayata nefes veren dingin bir yüz olarak düşledi. Badem gözlerim, yanaklarımdaki üçlü benekler ve sekiz yöne uzanan ışınlarımla saraya aydınlık ve düzen taşırım.',
      en: 'I am the Human-Faced Sun radiating light and warmth from the walls of Kubadabad Palace! Seljuk artists envisioned the sun not merely as a celestial orb, but as a serene, life-giving face whose rays carry clarity and cosmic order across the palace.'
    },
    audioUrl: { tr: '/audio/tiles/gunes.mp4' },
    dominantColors: ['siyah', 'kobalt', 'firuze'],
    hotspots: [
      {
        id: 'gunes-yuz',
        x: 50,
        y: 49,
        label: { tr: 'Ay Yüzlü Güneş Portresi', en: 'Moon-Faced Solar Portrait' },
        detail: {
          tr: 'Düz kaşlar, badem gözler, yanaklardaki üçlü benekler ve yüzü çerçeveleyen kıvrımlı zülüfler, 13. yüzyıl Selçuklu güzellik idealini yansıtır.',
          en: 'Straight brows, almond eyes, three-dot cheek marks, and curling side locks reflect the classic 13th-century Seljuk beauty ideal.'
        }
      },
      {
        id: 'gunes-isin',
        x: 50,
        y: 20,
        label: { tr: 'Dilimli Hale ve Çiftli Işınlar', en: 'Scalloped Halo & Paired Rays' },
        detail: {
          tr: 'Güneş kursunu saran dilimli çerçeve ve çevresinden yıldızın sekiz köşesine uzanan çiftli ışın çizgileri, ışığın evrene yayılışını anlatır.',
          en: 'The scalloped ring around the solar disc and paired rays shooting toward the eight star points express light radiating through the cosmos.'
        }
      }
    ],
    quiz: [
      {
        question: {
          tr: 'Güneş kursunun çevresinden yıldız köşelerine uzanan çiftli çizgiler neyi betimler?',
          en: 'What do the paired lines extending from the solar disc toward the star points depict?'
        },
        options: {
          tr: ['Güneş ışınlarını ve aydınlığı', 'Deniz dalgalarını', 'Dağ zirvelerini'],
          en: ['Sun rays and radiance', 'Sea waves', 'Mountain peaks']
        },
        correctIndex: 0,
        hint: {
          tr: 'Eserin adındaki gök cisminin etrafa yaydığı şeyi düşün.',
          en: 'Think about what the celestial body in the artwork’s name radiates.'
        }
      },
      {
        question: {
          tr: 'İnsan Yüzlü Güneş motifi Selçuklu saray kültüründe neyi simgeler?',
          en: 'What does the Human-Faced Sun motif symbolize in Seljuk palace culture?'
        },
        options: {
          tr: ['Işık, yaşam enerjisi ve evrensel düzeni', 'Kış uykusunu', 'Gizli haritaları'],
          en: ['Light, vitality, and cosmic order', 'Winter hibernation', 'Secret maps']
        },
        correctIndex: 0,
        hint: {
          tr: 'Güneşin doğaya ve yaşama kattığı temel anlamı hatırla.',
          en: 'Recall the essential meaning the sun brings to nature and life.'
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
      tr: 'İnce kobalt mavisi gövdesi, başını geriye çeviren dikkatli bakışı ve üst köşeye doğru S kıvrımıyla yükselen kuyruğuyla dostluğu, iz sürmeyi ve koruyuculuğu anlatan çinidir. Çevresini saran koyu rumi kıvrımlar ve mavi yıldız çerçevesi, Beyşehir ormanlarındaki sürek avlarının canlı atmosferini yansıtır.',
      en: 'A tile depicting friendship, tracking, and vigilance through its slender cobalt-blue body, alert backward glance, and S-curved tail rising to the top point. Surrounding dark rumi scrolls and a blue star border evoke royal hunts in the Beyşehir woods.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Dostluk, Sadakat ve Güven', en: 'Friendship, Loyalty & Trust' },
      historicalMemory: {
        tr: 'Av kültürünün sadık yol arkadaşı olan tazı, Selçuklu günlük yaşamında insan ile hayvan arasındaki güven bağını gözler önüne serer. Somut olmayan kültürel hafızada vefa, dostluk ve ortak görevde dikkat bilincini yaşatır.',
        en: 'As a loyal companion in Seljuk daily life, the hound illustrates deep trust between humans and animals, preserving values of friendship, fidelity, and attentiveness.'
      }
    },
    story: {
      tr: 'Beyşehir Gölü kıyısındaki ormanlarda sürek avı başladığında keskin gözlerimle kafileye yol gösteren Av Köpeği’yim! Başımı geriye çevirip dik kulaklarımla her sesi dinler, yıldızın üst ucuna uzanan kıvrımlı kuyruğumla sultanın av gezilerinde sadık bir yol arkadaşı olduğumu gösteririm.',
      en: 'When royal hunts began in the woods along Lake Beyşehir, I was the sharp-eyed Hunting Hound leading the retinue! Looking back with pointed ears alert and my curved tail sweeping to the star’s crown, I stand as a lasting symbol of loyalty and vigilance.'
    },
    audioUrl: { tr: '/audio/tiles/av-kopegi.mp4' },
    dominantColors: ['kobalt', 'siyah'],
    hotspots: [
      {
        id: 'kopek-govde',
        x: 42,
        y: 30,
        label: { tr: 'Geriye Bakan Baş ve Dik Kulaklar', en: 'Backward Gaze & Pointed Ears' },
        detail: {
          tr: 'Başını arkaya çevirmiş duruşu ve uzun dik kulakları, av köpeğinin tetikte bekleyişini ve keskin dikkatini vurgular.',
          en: 'Its backward-turned head and long pointed ears emphasize alert watchfulness and keen focus.'
        }
      },
      {
        id: 'kopek-kuyruk',
        x: 64,
        y: 28,
        label: { tr: 'Tepeye Uzanan S Kıvrımlı Kuyruk', en: 'S-Curved Tail to the Crown' },
        detail: {
          tr: 'Sırtın üzerinden yukarı doğru zarif bir S yayı çizerek yükselen kuyruk, 8 köşeli yıldızın üst köşesini estetik biçimde doldurur.',
          en: 'The tail sweeping upward in a graceful S-curve aesthetically fills the upper point of the 8-pointed star.'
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
      tr: 'İnsan başlı, kobalt ve siyah benekli aslan gövdeli ve tepeye yükselen kıvrımlı kanatlı yapısıyla aklı ve fiziksel gücü birleştiren koruyucu mitolojik figürdür. Orta Asya ve Ön Asya sanat geleneklerinin Anadolu Selçuklu potasındaki sentezini temsil eder.',
      en: 'A protective mythical figure uniting intellect and physical strength with a human head, cobalt-and-black spotted lion body, and tall curved wing. It represents the synthesis of Central and Western Asian art traditions in Anatolian Seljuk culture.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Bilgelik, Sabır ve Öz Denetim', en: 'Wisdom, Patience & Self-Control' },
      historicalMemory: {
        tr: 'İnsan başı ile aslan gövdesinin birleşimi, Orta Asya ve Ön Asya sözlü anlatılarından Anadolu’ya taşınan kadim bir düşünce mirasıdır. Fiziksel gücün ancak akıl, bilgelik ve sabırla birleştiğinde koruyucu olacağını öğretir.',
        en: 'Uniting a human head with a lion’s body reflects ancient narratives transmitted across Central and Western Asia, teaching that strength must be guided by wisdom and patience.'
      }
    },
    story: {
      tr: 'İnsan başımla düşünen aklı ve bilgeliği, benekli aslan gövdemle sarsılmaz cesareti, yıldızın tepesine uzanan kanadım ve kobalt mavisi kıvrık kuyruğumla ise göksel koruyuculuğu tek bedende birleştiririm. Kubadabad’ın duvarlarında nöbet tutarken akıl ile güç birleştiğinde kötülüklerin barınamayacağını hatırlatırım.',
      en: 'I unite human intellect and wisdom, a spotted lion’s courage, a soaring wing, and a curling cobalt tail within one form. Standing watch on Kubadabad’s walls, I remind every guest that where wisdom meets strength, no harm can endure.'
    },
    audioUrl: { tr: '/audio/tiles/kanatli-sfenks.mp4' },
    dominantColors: ['kobalt', 'siyah'],
    hotspots: [
      {
        id: 'sfenks-kanat',
        x: 47,
        y: 34,
        label: { tr: 'Tepeye Yükselen Kanat ve Kıvrık Kuyruk', en: 'Soaring Wing & Spiral Cobalt Tail' },
        detail: {
          tr: 'Gövdeden yıldızın üst köşesine yükselen siyah kanat ve sağ üstte halka çizen kobalt mavisi kuyruk, varlığın göksel koruyucu niteliğini vurgular.',
          en: 'The tall black wing rising to the top star point and the curling cobalt tail highlight its celestial guardianship.'
        }
      },
      {
        id: 'sfenks-bas',
        x: 31,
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
      tr: 'Sanat tarihinde siren (harpi) olarak bilinen insan başlı kuş figürünün, başındaki hale ve üç dilimli Selçuklu tacıyla betimlendiği yıldız çinidir. Kobalt mavisi göğsü, yukarı kıvrılan kuyruğu ve zemini saran siyah rumi kıvrımları figüre hem mitolojik bir zarafet hem de saray saygınlığı kazandırır.',
      en: 'A star tile depicting a crowned siren (harpy)—a mythical human-headed bird—wearing a halo and three-lobed Seljuk crown. Its cobalt-blue chest, upward-sweeping tail, and black rumi background give the figure both mythical grace and courtly dignity.'
    },
    intangibleHeritage: {
      coreValue: { tr: 'Saygı, Zarafet ve Kültürel Mirasa Sahip Çıkma', en: 'Respect, Grace & Cultural Stewardship' },
      historicalMemory: {
        tr: 'Sözlü anlatılardan saray sanatına aktarılan taçlı siren figürü, Selçuklu toplumunun hayal dünyasını ve nezaket kültürünü taşıyan somut olmayan bir hafıza belgesidir. Kültürel mirasa saygı ve incelikli iletişim değerini bugüne taşır.',
        en: 'Transmitted from oral storytelling into palace art, the crowned siren preserves the imagination and courtesy of Seljuk society, fostering respect for cultural heritage today.'
      }
    },
    story: {
      tr: 'Başımdaki hale ve üç dilimli Selçuklu tacıyla sarayın en zarif sakinlerinden biriyim. Çini sanatçısı beni çizerken ne yalnızca bir kuşa ne de insana benzetti; kobalt mavisi tüylerim ve zarif tebessümümle gökyüzünün hafifliğini hükümdarlık makamının saygınlığıyla buluşturdu.',
      en: 'Wearing my halo and three-lobed Seljuk crown, I am one of the palace’s most graceful residents. Uniting cobalt plumage and avian lightness with royal dignity, the tile artist made me a timeless witness to Seljuk artistic refinement.'
    },
    dominantColors: ['kobalt', 'siyah'],
    hotspots: [
      {
        id: 'tac-detay',
        x: 54,
        y: 20,
        label: { tr: 'Hale ve Üç Dilimli Selçuklu Tacı', en: 'Halo & Three-Lobed Seljuk Crown' },
        detail: {
          tr: 'Ay yüzlü portreyi çevreleyen hale ve başındaki üç dilimli taç, figürü sıradan bir mitolojik kuştan ayırarak doğrudan saray soyluluğuna bağlar.',
          en: 'The halo framing its moon-face and the three-lobed crown link the figure directly to Seljuk royalty.'
        }
      },
      {
        id: 'tac-kanat',
        x: 74,
        y: 48,
        label: { tr: 'Yukarı Kıvrılan Kobalt Kuyruk ve Kanatlar', en: 'Sweeping Cobalt Tail & Wings' },
        detail: {
          tr: 'Sağa ve yukarı doğru güçlü bir yay çizerek uzanan kobalt mavisi kuyruk ile koyu kanat işlemeleri kompozisyona dinamik bir zarafet katar.',
          en: 'The sweeping cobalt-blue tail arching upward and dark wing details give dynamic grace to the composition.'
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