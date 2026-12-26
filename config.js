/* OFFTIDE · dados que mudam com o tempo. Edite aqui: faixas, suportes, vídeos, fotos, contato e redes. */
window.KIT = {
  whatsapp: "5531996080109",
  whatsappTexto: "(31) 99608-0109",
  mensagem: { pt: "Oi! Vi o mídia kit do OFFTIDE e quero consultar uma data.", en: "Hi! I saw OFFTIDE's media kit and would like to check a date." },

  // player: link de incorporação (Spotify: /embed/track/ID ou /embed/album/ID · Apple Music: embed.music.apple.com)
  faixas: [
    { id: "imperfection", nome: "Imperfection Creates", artistas: "OFFTIDE", selo: "IAMT", ano: "2023", selinho: "Top 1 Beatport", capa: "imperfection-creates", player: "https://embed.music.apple.com/us/album/1703749208?theme=dark", link: "https://music.apple.com/us/album/imperfection-creates/1703749208", onde: "Apple Music" },
    { nome: "Heart of Aces", artistas: "OFFTIDE", selo: "VAZIO", ano: "2026", capa: "heart-of-aces", player: "https://open.spotify.com/embed/track/29cUr3APHK8faopwLBdZGC?theme=0", link: "https://open.spotify.com/track/29cUr3APHK8faopwLBdZGC", onde: "Spotify" },
    { nome: "Lose My Mind", artistas: "OFFTIDE, Kamikaze (BR)", selo: "Marginalia", ano: "2026", capa: "lose-my-mind", player: "https://open.spotify.com/embed/track/41jQPaNbfPb9pokv2n3tfx?theme=0", link: "https://open.spotify.com/track/41jQPaNbfPb9pokv2n3tfx", onde: "Spotify" },
    { nome: "The Time Is Now", artistas: "OFFTIDE, Kamikaze (BR), Timelapse", selo: "Marginalia", ano: "2026", capa: "the-time-is-now-timelapse-remix", player: "https://open.spotify.com/embed/album/5VrSHxVYwi51lf2CENe9r5?theme=0", link: "https://open.spotify.com/album/5VrSHxVYwi51lf2CENe9r5", onde: "Spotify" },
    { nome: "Sweet Trip", artistas: "OFFTIDE", selo: "Marginalia", ano: "2025", capa: "sweet-trip", player: "https://open.spotify.com/embed/track/4jcAdvE5GB2UHkBovCSby3?theme=0", link: "https://open.spotify.com/track/4jcAdvE5GB2UHkBovCSby3", onde: "Spotify" },
    { nome: "Hypnotic", artistas: "Kamikaze (BR), OFFTIDE", selo: "Tell Me EP", ano: "2024", capa: "hypnotic", player: "https://open.spotify.com/embed/track/4rWJ4aEXGFrkeFf0zTHMdW?theme=0", link: "https://open.spotify.com/track/4rWJ4aEXGFrkeFf0zTHMdW", onde: "Spotify" }
  ],

  suportes: ["ELIF", "Julya Karma", "Argia", "Ivory", "Yulia Niko", "Brina Knauss", "Tim Engelhardt", "Kasia", "Nora En Pure", "19:26", "Damian Lazarus", "Youna", "Lampetee", "Samantha Loveridge"],

  // fotos que passam atrás do bloco de suportes (duas fileiras)
  suportesFotos: [["pe", "povo-pb", "fumaca", "costas-pb", "luzes", "tenda"], ["cabine-pb", "braco", "mao-pb", "laser", "pista-pb", "reto"]],

  // fotos que vêm na direção de quem rola, na frase: [foto, x em vw, y em vh, largura em vw]
  frase: [["mao-pb", -40, -6, 29], ["perfil-pb", 41, 10, 30], ["tenda", -38, 22, 28], ["braco", 38, -26, 42], ["costas-pb", -42, 4, 29], ["cabine-pb", 42, 14, 29], ["larga", -36, -28, 44], ["pista-pb", 40, -10, 28], ["povo-pb", -41, 16, 29], ["luzes", 41, 6, 28]],

  // galeria: três colunas e uma foto larga no fim
  galeria: [["dedos", "povo-pb", "maos"], ["mao-pb", "laser", "pe"], ["cdj", "horta", "costas-pb"]],
  galeriaLarga: "larga",

  set: "Nvvtm8QsU-s",   // set em destaque: código do vídeo no YouTube

  videos: [1, 2, 3, 4, 5],   // assets/video/v{n}.mp4 (completo), p{n}.mp4 (prévia muda), v{n}.webp (capa). O 1 é o grande.

  redes: [
    { nome: "Instagram", perfil: "@offtide_", url: "https://www.instagram.com/offtide_/" },
    { nome: "Spotify", perfil: "OFFTIDE", url: "https://open.spotify.com/artist/3n3QbgbNPVEjBc1QjJB7Yp" },
    { nome: "SoundCloud", perfil: "offtide", url: "https://soundcloud.com/offtide" },
    { nome: "YouTube", perfil: "@offtide_", url: "https://youtube.com/@offtide_" }
  ]
};
