// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  // --- Secret Date / Password Protection ---
  password: {
    code: '2813',
    title: 'enter a secret date',
    subtitle: 'a date only we know ♡',
    buttonText: 'UNLOCK ♡',
    errorMessages: [
      'no babee!',
      'no try 2813',
    ],
    sticker: '/images/hello-kitty-crying.jpg',
  },

  welcome: {
    greeting: 'hello ',
    name: 'my love',
    question: 'would you like to open your gift?',
    yesButton: 'YES PLEASE',
    noButton: 'NO THANKS',
  },

  noThanks: {
    message: "i promise you'll like it",
    tryAgainButton: 'TRY AGAIN',
  },

  menu: {
    title: 'pick a gift',
    subtitle: 'choose one to open ↓',
    items: [
      { id: 'memories', icon: '📸', sticker: '/images/hello-kitty-camera.jpg', label: 'Captured\nMemories' },
      { id: 'flowers', icon: '🌷', sticker: '/images/hello-kitty-flowers.jpg', label: 'Virtual\nFlowers' },
      { id: 'song', icon: '🎵', sticker: '/images/hello-kitty-music.jpg', label: 'our\nsong' },
      { id: 'letter', icon: '💌', sticker: '/images/hello-kitty-cake.jpg', label: 'Love\nLetter' },
    ],
  },

  memories: {
    title: 'our memories',
    returnButton: 'RETURN',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'cute' },
      
    ],
  },



  flowers: {
    title: 'for you',
    returnButton: 'RETURN',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      `"I will always love you♥️"`,
      `"Enty habibty w benty w ahla hdya mn rabena lya♥️"`,
      `"Rabena ykrmny w ashelk ala rasy♥️"`,
      `"Yarab ashofk agml w ang7 w ashtr wahda w tb’e ang7 doctora wna fe dahrk lhd akhr omry w hfdl adl3 feky lhd ma amot♥️"`,
      `"Hfdl tol elomr maaky w fe dahrk w bhmeky w mhafez aleky mn eldenya kolha♥️"`,
      `"Rabena ykhleky lya ya alb hamody w lololo w alby w hyaty kolha♥️"`,
      `"Ana msh bs bhbk ana bmot feky w b3sh’k♥️"`,
      `"‘Oly ala’y ana zyk feeen yally mfesh fe gmalk etnennnn♥️😝"`,
    ],
  },

  song: {
    title: 'our song',
    returnButton: 'RETURN',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    returnButton: 'RETURN',
    message: `Sabah elkher elnharda mokhtlf aan kol mara b’olk feha sbah elkher ya kol hyaty ay awad rabena lya ya ahla haga hsltly mn sa3t ma etwldt ya agml hdya mn rabena hbet elnharda a3ml haga tfdl maana tol elomr w nfdl fakrena lhd ma nkbr w nb’a m3 ayalna w n’olhm.
Hbet a’olk elnharda hagat kter awy zy en ana bmot feky zy en ana omry ma hbet hd keda wla shoft nfsy maa hd keda enty bgd gamila awy enty bnoty w gamilty w my girl w my dalo3a w my everything. Ana aaysh ashan adl3k w ahssk bl aman w asnd dahrk w akhleky thoty soba3k fe ein ay hd fl denya de tol mna feha w ashan kol ma rabena ykrmny w yrzo’ny aktr w aktr ahawl afrhk w a3mlk el tst7’eh bgd aktr w aktr. Hbet a’olk ana fakhor beky awy w fakhor enk btzakry w shatra w bt3mle hagat kter hlwa. Aayz a’olk enk omrk ma fshlte tbsteny w ehtmamk elhlw w hnytk elgamila w tebtk elmfesh mnha ana lw mhzoz fe haga fl denya de hb’a mhzoz eny erftk w et’abelna ahla sodfa fe hyaty
Aayz aw3dk bkam haga fl akher ana hfdl tol omry bahbk w hfdl tol omry bhmeky w bhafez aleky w afdeky b rohy w alby w nafsy ashan ala’y benty habibty w denyety kolha mbsota ya jujty w waad mne hfdl hnyn w tayeb maaky w hfdl adl3 feky w hfdl ashg3k w ahwn aleky kol haga fl denya ashan enty lya wna leky w mhma hsl haaml kol haga ashank w ashan nfdl sawa tol elomr
Ahla sabah elkher ya kol kher fe hyaty.
Bmot feky ya jujty ya roh alby♥️♥️♥️♥️`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
