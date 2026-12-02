var IMG_EXTS = [".jpg", ".png", ".webp"];
function isHttpUrl(src) {
  return typeof src === "string" && /^https?:\/\//i.test(src);
}
function imgUrl(baseOrUrl, fallbackSeed) {
  if (!baseOrUrl) return "https://picsum.photos/seed/" + (fallbackSeed || "jb") + "/420/525";
  if (isHttpUrl(baseOrUrl)) return baseOrUrl;
  return "./img/" + baseOrUrl + ".jpg";
}
function bindImgFallback(imgEl, baseOrUrl, fallbackSeed) {
  if (!baseOrUrl) return;
  var idx = 0;
  var tries = isHttpUrl(baseOrUrl)
    ? [baseOrUrl]
    : IMG_EXTS.map(function (ext) { return "./img/" + baseOrUrl + ext; });
  if (fallbackSeed) tries.push("https://picsum.photos/seed/" + fallbackSeed + "/420/525");
  imgEl.addEventListener("error", function () {
    idx++;
    if (idx < tries.length) {
      imgEl.src = tries[idx];
    }
  });
}

var P = {
  jaquetaBomber: ["JAQUETA BOMBER", 200, 0, 2, ["https://scontent-gru1-2.xx.fbcdn.net/v/t51.75761-15/510964626_18052929053580635_9093233125104444240_n.jpg?stp=dst-jpegr_tt6&cstp=mx1440x1920&ctp=s1440x1920&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=huqzxaNEGUUQ7kNvwESMs2i&_nc_oc=AdpmiO3fCWN_wEt0zWB4NgyDuRB6ECj1Of1pEEzld25tNG3moqBJ3No5ynS_Np1NeGxIpjpiNJL5PPG6ZOFq6Ox9&_nc_zt=23&se=-1&_nc_ht=scontent-gru1-2.xx&_nc_gid=91SGDMaGAIX0AjRAHkJmjQ&_nc_ss=7b3a8&oh=00_AQWR5oygIjE60zngH1BvQOQD1C6XBAIwq4jf9DIglcJVYA&oe=6B15654F"], [{ label: "Preto Fosca", idx: 0 }]],
  bobojaco: ["BOBOJACO OVERSIZE", 130, 0, 1, ["https://scontent-gru2-2.xx.fbcdn.net/v/t51.75761-15/509904902_18052929026580635_3892533741298175548_n.jpg?stp=dst-jpegr_tt6&cstp=mx1440x1920&ctp=s1440x1920&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=sTI6AOJdTgkQ7kNvwHADTO6&_nc_oc=AdooYI7s4dVrvaQtTztauCFBmdiMVg_xxGcwUxSIDS8IEoNkKEEg4jbfOlPT0kS5956_7u-7ajkHspirbIh71UBW&_nc_zt=23&se=-1&_nc_ht=scontent-gru2-2.xx&_nc_gid=IA08ixZki9FHwI9m4v4YhQ&_nc_ss=7b3a8&oh=00_AQUaWK53X6vo5F6Z2C6q_nb6Xo7QpqxPVXZSV2OOk-BcTw&oe=6B1590D9"], [{ label: "Preto", idx: 0 }]],
  mizunoPretoCinza: ["TENIS MIZUNO SORAYAMA", 150, 0, 1, ["https://scontent-gru2-2.xx.fbcdn.net/v/t39.30808-6/480965162_646455561266262_7443878909754228087_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1347&ctp=s1080x1347&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=UgsyrZQKGuAQ7kNvwGndEyv&_nc_oc=AdpGOhbpp-XVhPk1-cKc58hohR0vFNPHgHLr-Jr5tAUiDnBnQ7UgBXgRyPI2mbsWde1jgwo2OMzzlwT9Lz1CmmWD&_nc_zt=23&_nc_ht=scontent-gru2-2.xx&_nc_gid=r3qmol95xaXUZtaJfMiPRQ&_nc_ss=7b3a8&oh=00_AQX_hviyaVFuiijVjO5myX6C2itmidIwhAFlvKoEPmGCCA&oe=6B158DAC"], [{ label: "Preto e Cinza", idx: 0 }]],
  mizunoSorayama: ["TENIS MIZUNO SORAYAMA", 450, 0, 3, ["https://scontent-gru2-2.xx.fbcdn.net/v/t39.30808-6/480608989_646455741266244_5881044684241505131_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1347&ctp=s1080x1347&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=3TskpHFa_qAQ7kNvwFihnf2&_nc_oc=AdrnPONN4fUU3JMJeI1yKotltq51kSvxB3ezlNKVKIQHpp98W-EHMwjSNeTW5xsWcEuxv3z-7TeXnFM9cY2PH4IH&_nc_zt=23&_nc_ht=scontent-gru2-2.xx&_nc_gid=5ApsjaRno6Cqm0CVo6_hGg&_nc_ss=7b3a8&oh=00_AQUCDK6DDrXHhMwETvD3A572Aqcgsc7CMnmtGHEx5eHoPA&oe=6B15692C", "https://scontent-gru2-2.xx.fbcdn.net/v/t39.30808-6/481002611_646455657932919_7353688774257878454_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1347&ctp=s1080x1347&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=DZ9PotVbi_wQ7kNvwER9Wfu&_nc_oc=AdoR2iWg9MmuOXTGwFAGRMmz89F7-ZOVlV-57w2MEB4TVxu5iNwm_MneLgO8eVb3CIhZmSLzy9HK15k2sncql4vf&_nc_zt=23&_nc_ht=scontent-gru2-2.xx&_nc_gid=yH8sDFXe4Cqpmv5YI4Iy5g&_nc_ss=7b3a8&oh=00_AQUF28B9KfxysIztji_wzjo4ExI3OfeiQE2r2DOMgU_ocg&oe=6B15794C"], [{ label: "Branco com Dourado", idx: 0 }, { label: "Prateado", idx: 1 }]],

  calcaAlfaiataria: [
    "CALÇA DE ALFAIATARIA COM AJUSTE LATERAL", 170, 0, 2,
    [
      "img-calcadealfaiataria/Calça de alfaiataria com ajuste lateral - Frente",
      "img-calcadealfaiataria/Calça de alfaiataria com ajuste lateral - costa",
      "img-calcadealfaiataria/Calça de alfaiataria com ajuste lateral - Lado",
      "img-calcadealfaiataria/Calça de alfaiataria com ajuste lateral - Bolso",
      "img-calcadealfaiataria/Calça de alfaiataria com ajuste lateral"
    ]
  ],

  jaquetaChicago: [
    "JAQUETA CHICAGO", 280, 0, 3,
    [
      "img-jaquetachicago/Jaqueta Chicago - frente",
      "img-jaquetachicago/Jaqueta Chicago - costa"
    ]
  ],

  kitZaraAzul: ["SHORT-ZARA-AZUL", 350, 0, 3, ["img-kitzara/Short-Zara-Azul"]],
  kitZaraBranco: ["SHORT-ZARA-BRANCO", 250, 300, 3, ["img-kitzara/Short-Zara-Branco"]],
  kitZaraPreto: ["SHORT-ZARA-PRETO", 180, 230, 2, ["img-kitzara/Short-Zara-Preto"]],
  kitZaraRosa: ["SHORT-ZARA-ROSA", 130, 150, 1, ["img-kitzara/Short-Zara-Rosa"]],

  poloOldMoney: [
    "POLO OLD MONEY", 180, 0, 2,
    [
      "img-polooldmoney/POLO OLD MONEY-BEGGE",
      "img-polooldmoney/POLO OLD MONEY-BRANCA",
      "img-polooldmoney/POLO OLD MONEY-PRETA",
      "img-polooldmoney/POLO OLD MONEY"
    ],
    [
      { label: "Bege", idx: 0 },
      { label: "Branca", idx: 1 },
      { label: "Preta", idx: 2 },
      { label: "Doce de leite", idx: 3 }
    ]
  ],

  camisetaZaras: [
    "CAMISETAS ZARAS", 130, 0, 1,
    ["https://scontent-gru2-2.xx.fbcdn.net/v/t51.75761-15/506084080_18051871982580635_825824958413281637_n.jpg?stp=dst-jpegr_tt6&cstp=mx1440x1914&ctp=s1440x1914&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=m5HazrYqdoYQ7kNvwGa0ygw&_nc_oc=AdpPdJdxf_tc6CnFyilPzZnnSM-UgHxA8lmCdVdm9mkxQFIVa3i7gz7j8mDBOmoidGjkWEY9uANO1-49pY6DZlkD&_nc_zt=23&se=-1&_nc_ht=scontent-gru2-2.xx&_nc_gid=s0YxbNjFnTM8EUXAtEeZHw&_nc_ss=7b3a8&oh=00_AQVfm8t2eKoZRhBUnTWEJfmJ74B7s8vH67zct8aLFouk1Q&oe=6B157686"]
  ],

  tenisLvVerdeBranco: [
    "TENIS LOUIS VUITTON VERDE E BRANCO", 450, 0, 3,
    ["https://scontent-gru2-2.xx.fbcdn.net/v/t39.30808-6/481217952_646447844600367_523799532067362067_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1204&ctp=s1080x1204&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=MWMbQo5i5uUQ7kNvwF1eE7v&_nc_oc=AdoQHKGHpnSAAqzXPTY-x6lvxw9g0X_qQz-woQMD8PhEB28NgcEELhIFZyjaflSzgNpmxmIr8GFxju7vCYnHZ_Vi&_nc_zt=23&_nc_ht=scontent-gru2-2.xx&_nc_gid=RiIzIXAtfPf2AME3bRRDsw&_nc_ss=7b3a8&oh=00_AQUzAyrQIw5nb9d1AB8kOLX49MQSxXPUUf-IcCNll0AAog&oe=6B154FF9"]
  ],

  boneBossPretoAzul: [
    "BONÉ DA BOSS PRETO COM AZUL ESMERALDA", 69.99, 80, 1,
    ["https://scontent-gru1-1.xx.fbcdn.net/v/t39.30808-6/475852870_632222392689579_5537740911054501406_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1350&ctp=s1080x1350&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=09vx2AoGUQ0Q7kNvwGJXsie&_nc_oc=AdrQfozbzSdlKO9syMtpiGQT7-2gRCM1c7_HslFiOGeclrZDzpT2SQpw3lbGhhvw1rs4cwz-6ZDB8oG7s_XXeR8t&_nc_zt=23&_nc_ht=scontent-gru1-1.xx&_nc_gid=cl04WLwlhpdObGyapXPlaQ&_nc_ss=7b3a8&oh=00_AQUPZLB1jPvjqNgaV77_pt0F1Kh00cmitL2_jK_NEHW_8A&oe=6B157C3A"]
  ],

  camisetaLacoste: [
    "CAMISETA LACOSTE", 130, 0, 1,
    [
      "https://scontent-gru2-2.xx.fbcdn.net/v/t39.30808-6/480776851_646443067934178_6695054943007172173_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1350&ctp=s1080x1350&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=RoUuKCJY27sQ7kNvwF5uKCG&_nc_oc=Ado2_Soq2fJUgvaDsMnCsZ4pdIguTMgDcMOAEGfUNfxNl_xJ5kvuWXV9vP9AaO6xwA6qmDjGnO02ZObI3ksl6N0j&_nc_zt=23&_nc_ht=scontent-gru2-2.xx&_nc_gid=YWCuQdTV7GPbSxFGkBDoeA&_nc_ss=7b3a8&oh=00_AQV-vNJA_WUFbqzeVtNOHNFhDS9V87douO7n_7aBTcu4og&oe=6B156387",
      "https://scontent-gru2-2.xx.fbcdn.net/v/t39.30808-6/480615560_646443057934179_1005083751171563479_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1350&ctp=s1080x1350&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=baiPLXVNsMQQ7kNvwEGd7a_&_nc_oc=AdodEcJTy-nvEBGICAr1t2jfev7l39Lq6HPayjl-ZTjNjOOouV66oC4Ln2tSh9TqavghwQusRA6HOsgsLPHYfXxR&_nc_zt=23&_nc_ht=scontent-gru2-2.xx&_nc_gid=FAVTde_CXkrsr-3cdJOdTA&_nc_ss=7b3a8&oh=00_AQVc3o4yumNld-9jjR7fpzdOH7NZmQ5NysTFUAwoQiKp0g&oe=6B15685F",
      "https://scontent-gru1-1.xx.fbcdn.net/v/t39.30808-6/480936581_646442777934207_5970154938561427842_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1350&ctp=s1080x1350&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=L_LmUP5Fmn0Q7kNvwFEwdlF&_nc_oc=Adp4cpfVOWoVT0yz7QKSira9000retHsgvog--7sWlQUqFAKF0uak-u8-Lx_pUrwtqtyTlbqJeuBQrTSWFvqB4OF&_nc_zt=23&_nc_ht=scontent-gru1-1.xx&_nc_gid=w2lPFyhAUjihq5pinJGyRg&_nc_ss=7b3a8&oh=00_AQWDhGEUgeJBEePTLIZ-ayZTPhWT8HISHiFC5A6kmcbEYw&oe=6B156227"
    ],
    [
      { label: "Verde Escuro", idx: 0 },
      { label: "Bege", idx: 1 },
      { label: "Branca", idx: 2 }
    ]
  ],

  camisaEva: [
    "CAMISA EVA", 160, 0, 2,
    [
      "https://scontent-gru1-1.xx.fbcdn.net/v/t39.30808-6/480829537_646442784600873_4586356346589252008_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1350&ctp=s1080x1350&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=2WYLVO3374cQ7kNvwEHJaGY&_nc_oc=Adp49e08YZIf_wX3KRSCB3kwko0fb21hpxjtRwZMVqFMXOgVFhyC5St1EXfkF3Y4M8vL_1j1r8uG_VrZKOLmVbcW&_nc_zt=23&_nc_ht=scontent-gru1-1.xx&_nc_gid=8Yfu-MP-vYGpVEOSFyqQyA&_nc_ss=7b3a8&oh=00_AQW3p167dLa5l01GI3WhQ_oly0WBp03HSUsV3bhVVSNE3A&oe=6B15683C",
      "https://scontent-gru2-2.xx.fbcdn.net/v/t39.30808-6/480779349_646443077934177_8604050276168126585_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1350&ctp=s1080x1350&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=9wsWnDkR-bcQ7kNvwF87CzX&_nc_oc=AdpAsGzpqQIY9HzZBCyOHzRer-zCKGdPDdzgOVA29AummT4lOKR8Cb6_Ns7H9uZ6wEu9TSie_7hWKwp4ahoeg6Wy&_nc_zt=23&_nc_ht=scontent-gru2-2.xx&_nc_gid=GoSWR2M9uv-yfyuATlIaKw&_nc_ss=7b3a8&oh=00_AQVcgEya6t9D4jZUgJqG96yX3Jg6dCd8NdGI2zXxnVFPZQ&oe=6B157862"
    ],
    [
      { label: "Branca", idx: 0 },
      { label: "Marrom Claro", idx: 1 }
    ]
  ],

  tenisNikeBotinha: [
    "TENIS NIKE BOTINHA", 450, 0, 3,
    [
      "https://scontent-gru1-1.xx.fbcdn.net/v/t51.82787-15/589370961_18071556695580635_5770630957725641691_n.jpg?stp=dst-jpegr_tt6&cstp=mx1440x1920&ctp=s1440x1920&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=kWW2J3poIZ4Q7kNvwE-yslw&_nc_oc=AdoTJfELbuF9KEHMl7w8bsevTE1PP3EdVj4K-DmnEDIB7Q6-XORxh1_wwG-9P0SglCK9_6aylqZxr5OPdgXJTElj&_nc_zt=23&se=-1&_nc_ht=scontent-gru1-1.xx&_nc_gid=TxHzsKjQNbsk4JOLlHYB3w&_nc_ss=7b3a8&oh=00_AQWFWj690VRw9-uH31WFuH5NGiCTHXDD7nglMhDKeDihuw&oe=6B157BC6",
      "https://scontent-gru2-2.xx.fbcdn.net/v/t51.82787-15/589367174_18071556680580635_1543435808911845335_n.jpg?stp=dst-jpegr_tt6&cstp=mx1440x1920&ctp=s1440x1920&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=qDRZCQQA-3MQ7kNvwEgCLU_&_nc_oc=AdpRBrwSTRSwz-mvYk884Vg2KrFBlHZ1iuwhSarv8jA1DhKjwtTC-CqdayF4SkjgHNPrWx4Pl9PtkG5q2ZkWCjj8&_nc_zt=23&se=-1&_nc_ht=scontent-gru2-2.xx&_nc_gid=Bc9ZSnvd0blQ8NgToT3r9Q&_nc_ss=7b3a8&oh=00_AQU9jl_Evkw_zkmUsIZxRoRMOy3bgzg1gVV5ZpaYArNxDw&oe=6B15751D",
      "https://scontent-gru2-1.xx.fbcdn.net/v/t51.82787-15/589206966_18071556704580635_9173141902678414703_n.jpg?stp=dst-jpegr_tt6&cstp=mx1440x1920&ctp=s1440x1920&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=xRs6l5-HcbkQ7kNvwFvyICk&_nc_oc=AdpNxvmIb90gIruSl4rPl23n9WBcgdL589rtjzZnVcFCTDiJDztpUaH5JZxT425MyBa819UQHEkXPS_lhIp7NDtS&_nc_zt=23&se=-1&_nc_ht=scontent-gru2-1.xx&_nc_gid=_qQfjGxIAntkyKoeFcxUug&_nc_ss=7b3a8&oh=00_AQW6p7pOl_IsEGLTsPXRyWHxouWq4iUhIrdgIek1Z6Gx_A&oe=6B15476C",
      "https://scontent-gru3-1.xx.fbcdn.net/v/t51.82787-15/590988847_18071556713580635_5890546750266496271_n.jpg?stp=dst-jpegr_tt6&cstp=mx1440x1920&ctp=s1440x1920&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=PMxqsPrKtFwQ7kNvwEK1p5Y&_nc_oc=Ado5IbpbbElAiSQ-kBk9sqydaRWUJ1jw16GgUFW37LPP0iE7SWFIXbHESB7NaLljdB5DbhfnxzLw17D9GtdtnBoF&_nc_zt=23&se=-1&_nc_ht=scontent-gru3-1.xx&_nc_gid=f1SzTJhJ9vffz68160l4mA&_nc_ss=7b3a8&oh=00_AQWQO34lePOVrAveRY0gWNsERN12b9vkPf3oGEZDk2mCwg&oe=6B156C1F"
    ],
    [
      { label: "Vermelha", idx: 0 },
      { label: "Azul e Branco", idx: 1 },
      { label: "Preto e Branco", idx: 2 },
      { label: "Branco e Preto", idx: 3 }
    ]
  ],

  bone: ["BONÉ", 69.99, 80, 1],
  verao: ["CONJUNTO VERÃO", 300, 0, 3],
  oculosDourado: ["ÓCULOS ARMAÇÃO DOURADA", 600, 0, 3, ["https://scontent-gru2-1.xx.fbcdn.net/v/t51.82787-15/812343035_18582223414067936_8898518228819291655_n.jpg?stp=dst-jpg_tt6&cstp=mx1086x817&ctp=s1086x817&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=_3FvwqN81rgQ7kNvwG-ISgz&_nc_oc=AdpFhPLXOZpWbJFhKsj1uBi_uvmwT0xqarX1geVKMzaCL5qBbsHMWeufA10aJXUpgeHJs3CQ386uxSvFzTKT8s9q&_nc_zt=23&_nc_ht=scontent-gru2-1.xx&_nc_gid=8jjvCuoSa1uVhthnjY8LFw&_nc_ss=7b3a8&oh=00_AQUhSoYBpvF-Wk6_QswmuezRX5kMb1sZG7isvrpgqaHhIQ&oe=6B156691", "https://scontent-gru1-2.xx.fbcdn.net/v/t51.82787-15/812400703_18582223405067936_7979183928452548243_n.jpg?stp=dst-jpg_tt6&cstp=mx1085x814&ctp=s1085x814&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=_lAJ4TFnPC4Q7kNvwHENDeP&_nc_oc=AdpUhDT0BpQuZq0zXLZjefSAIAIWnDWtPnuUAERU6KgssNygINYIG1WCFb-x90gIyRZqjbwatbGXkcrMp-ZLMvqO&_nc_zt=23&_nc_ht=scontent-gru1-2.xx&_nc_gid=xf4ov1wkbick4952kDJ9RQ&_nc_ss=7b3a8&oh=00_AQWYLTEDH_z7oeX6OGrqYPkSzfEg-FLqnRkKSoKDBEu8AA&oe=6B157352", "https://scontent-gru2-1.xx.fbcdn.net/v/t51.82787-15/813212439_18582223441067936_2942054266385141743_n.jpg?stp=dst-jpg_tt6&cstp=mx1086x817&ctp=s1086x817&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=UGtmvvrW8RkQ7kNvwGxXOsH&_nc_oc=Adoa-jM942GMbifXczsiayc1e8MNweAUzTRgi1TinkT4nt06muBwaDro444EzCLwqTpAg6kb7wS24V2gXsB-Zx3o&_nc_zt=23&_nc_ht=scontent-gru2-1.xx&_nc_gid=H-Ckf6KTDv8mtE2nwgd58A&_nc_ss=7b3a8&oh=00_AQVXCp57L5_jAdIlxSqwqli66zLHkoJxOTnDnrOJPttrLQ&oe=6B158F25", "https://scontent-gru2-2.xx.fbcdn.net/v/t51.82787-15/812224208_18582223396067936_4450821751751090533_n.jpg?stp=dst-jpg_tt6&cstp=mx896x671&ctp=s896x671&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=1WqnEPgyd5AQ7kNvwHJwXjO&_nc_oc=AdqKZnr1dMd1ZzePg_1b_qH7RvXfi9AA6RASdlJAxcv2SW5LONoylpmakwuKG_xJdjdtVBjt9VrtunDBAMnb3jq6&_nc_zt=23&_nc_ht=scontent-gru2-2.xx&_nc_gid=3w8WFtbZwA_xsF4pgZYHEA&_nc_ss=7b3a8&oh=00_AQVwO0BryZu8hPj8jM0PkRSNv3uyrGJOiEXT3_mK9cRuJg&oe=6B15860B"], [{ label: "Lente Preta Fosca", idx: 0 }, { label: "Lente Dourada", idx: 1 }, { label: "Lente Preta", idx: 2 }, { label: "Lente Transparente", idx: 3 }]],
  camisao: ["CAMISÃO LINHO", 160, 0, 2],
  perfume1: ["PERFUME FP", 280, 0, 3],
  perfume2: ["PERFUME ANGEL", 320, 0, 3],
  oculos1: ["ÓCULOS AVIADOR", 150, 0, 2],
  oculos2: ["ÓCULOS QUADRADO", 140, 0, 1]
};

var uidSeq = 0;
var uidState = {};
function brl(v) { return "R$" + v.toFixed(2).replace(".", ","); }

function getProdFotos(k) {
  var p = P[k];
  if (p && p[4] && p[4].length) return p[4];
  return [null];
}

function card(k, gratis) {
  var p = P[k];
  var pct = p[2] ? Math.round((1 - p[1] / p[2]) * 100) : 0;
  var fotos = getProdFotos(k);
  var cores = p[5] || null;
  var uid = "c_" + (++uidSeq);
  uidState[uid] = { k: k, idx: 0 };

  var curIdx = 0;
  var baseFoto = fotos[curIdx];
  var srcAttr = imgUrl(baseFoto, k + "_" + curIdx);

  var setasHtml = fotos.length > 1
    ? '<button type="button" class="ang-btn prev" data-uid="' + uid + '" aria-label="Ângulo anterior">&#10094;</button>' +
      '<button type="button" class="ang-btn next" data-uid="' + uid + '" aria-label="Próximo ângulo">&#10095;</button>' +
      '<div class="ang-dots">' + fotos.map(function (_, idx) {
        return '<span class="' + (idx === curIdx ? "on" : "") + '" data-uid="' + uid + '" data-i="' + idx + '"></span>';
      }).join("") + '</div>'
    : "";

  var coresHtml = cores
    ? '<div class="cor-swatches">' + cores.map(function (c) {
        var isOn = (c.idx === curIdx);
        return '<button type="button" class="cor-chip ' + (isOn ? "on" : "") + '" data-uid="' + uid + '" data-i="' + c.idx + '">' + c.label + '</button>';
      }).join("") + '</div>'
    : "";

  return '<div class="card" data-uid="' + uid + '" data-prod="' + k + '"><div class="im">' +
    '<img class="p-img" data-uid="' + uid + '" data-k="' + k + '" loading="lazy" src="' + srcAttr + '" alt="' + p[0] + '">' +
    (gratis ? '<span class="gratis"><svg width="14" height="14"><use href="#truck"/></svg>GRÁTIS</span>' : '') +
    setasHtml +
    '</div><div class="info"><div class="nome">' + p[0] + '</div>' +
    coresHtml +
    (pct ? '<div class="off">-' + pct + '% OFF</div>' : '') +
    '<div class="pr">' + brl(p[1]) + (p[2] ? '<s>' + brl(p[2]) + '</s>' : '') + '</div>' +
    '<div class="pa">' + (p[3] > 1 ? p[3] + ' x de ' + brl(p[1] / p[3]) + ' sem juros' : '') + '</div>' +
    '<button class="btn comprar">Comprar <svg width="16" height="16"><use href="#cesta"/></svg></button></div></div>';
}

function refreshCardByUid(uid) {
  var st = uidState[uid];
  if (!st) return;
  var p = P[st.k];
  if (!p) return;
  var fotos = getProdFotos(st.k);
  var curIdx = st.idx % fotos.length;
  var baseFoto = fotos[curIdx];
  var newSrc = imgUrl(baseFoto, st.k + "_" + curIdx);

  var el = document.querySelector('.card[data-uid="' + uid + '"]');
  if (!el) return;
  var img = el.querySelector(".p-img");
  if (img) {
    img.src = newSrc;
    if (baseFoto) bindImgFallback(img, baseFoto, st.k + "_" + curIdx);
  }
  el.querySelectorAll(".ang-dots span").forEach(function (sp, idx) {
    sp.classList.toggle("on", idx === curIdx);
  });
  if (p[5]) {
    el.querySelectorAll(".cor-chip").forEach(function (ch) {
      ch.classList.toggle("on", parseInt(ch.dataset.i, 10) === curIdx);
    });
  }
}

function attachAllImgFallbacks(root) {
  (root || document).querySelectorAll("img.p-img").forEach(function (img) {
    var uid = img.dataset.uid;
    var st = uidState[uid];
    var k = st ? st.k : img.dataset.k;
    var fotos = getProdFotos(k);
    var curIdx = st ? (st.idx % fotos.length) : 0;
    if (fotos[curIdx]) bindImgFallback(img, fotos[curIdx], k + "_" + curIdx);
  });
}

document.addEventListener("click", function (e) {
  var prev = e.target.closest(".ang-btn.prev");
  if (prev) {
    e.preventDefault();
    e.stopPropagation();
    var uid = prev.dataset.uid;
    var st = uidState[uid];
    if (!st) return;
    var len = getProdFotos(st.k).length;
    st.idx = (st.idx - 1 + len) % len;
    refreshCardByUid(uid);
    return;
  }
  var next = e.target.closest(".ang-btn.next");
  if (next) {
    e.preventDefault();
    e.stopPropagation();
    var uid2 = next.dataset.uid;
    var st2 = uidState[uid2];
    if (!st2) return;
    var len2 = getProdFotos(st2.k).length;
    st2.idx = (st2.idx + 1) % len2;
    refreshCardByUid(uid2);
    return;
  }
  var dot = e.target.closest(".ang-dots span");
  if (dot) {
    e.preventDefault();
    e.stopPropagation();
    var uid3 = dot.dataset.uid;
    if (!uidState[uid3]) return;
    uidState[uid3].idx = parseInt(dot.dataset.i, 10) || 0;
    refreshCardByUid(uid3);
    return;
  }
  var chip = e.target.closest(".cor-chip");
  if (chip) {
    e.preventDefault();
    e.stopPropagation();
    var uid4 = chip.dataset.uid;
    if (!uidState[uid4]) return;
    uidState[uid4].idx = parseInt(chip.dataset.i, 10) || 0;
    refreshCardByUid(uid4);
  }
});

function lista(ks, g) { return ks.map(function (k) { return card(k, g && k === "oculosDourado"); }).join(""); }

var h = '';
h += '<section class="vit" id="destaques"><h2 class="t">Destaques</h2><div class="g5">' + lista(["jaquetaBomber", "bobojaco", "mizunoPretoCinza", "mizunoSorayama", "calcaAlfaiataria", "jaquetaChicago", "kitZaraAzul", "kitZaraBranco", "kitZaraPreto", "kitZaraRosa"]) + '</div></section>';
h += '<section class="vit"><h2 class="t">Lançamentos</h2><div class="g5">' + lista(["poloOldMoney", "camisetaZaras", "tenisLvVerdeBranco", "boneBossPretoAzul", "camisetaLacoste", "camisaEva", "tenisNikeBotinha", "jaquetaChicago", "calcaAlfaiataria", "oculosDourado"], true) + '</div></section>';
h += '<section class="vit"><h2 class="t">Ofertas<span class="ext">&#8599;</span></h2><div class="g3">' + lista(["boneBossPretoAzul", "camisetaLacoste", "tenisNikeBotinha"]) + '</div></section>';
h += '<section class="promo"><h2 class="t">Promoções</h2><div class="hz">' + lista(["camisetaZaras", "camisaEva", "tenisLvVerdeBranco"]) + '</div></section>';
h += '<section class="vit"><h2 class="t">Mais vendidos</h2><div class="car"><button class="seta e" id="ce">&#10094;</button><div class="trilho" id="trilho">' + lista(["poloOldMoney", "camisetaLacoste", "tenisNikeBotinha", "camisetaZaras", "camisaEva", "tenisLvVerdeBranco", "boneBossPretoAzul", "calcaAlfaiataria"]) + '</div><button class="seta d" id="cd">&#10095;</button></div></section>';
document.getElementById("vitrines").innerHTML = h;
attachAllImgFallbacks(document.getElementById("vitrines"));


// slider + fallback caso imagem local não carregue
var sl = document.querySelectorAll(".slide"), ds = document.querySelectorAll("#dots span"), i = 0;
sl.forEach(function (s) {
  var img = s.querySelector(".banner-img");
  if (!img) return;
  function marcarQuebrada() { s.classList.add("img-broken"); }
  img.addEventListener("error", marcarQuebrada);
  if (img.complete && img.naturalWidth === 0) marcarQuebrada();
});
function ir(n) { i = (n + sl.length) % sl.length; sl.forEach(function (s, k) { s.classList.toggle("on", k === i); ds[k].classList.toggle("on", k === i); }); }
document.getElementById("ant").onclick = function () { ir(i - 1); };
document.getElementById("prox").onclick = function () { ir(i + 1); };
ds.forEach(function (d, k) { d.onclick = function () { ir(k); }; });
setInterval(function () { ir(i + 1); }, 6000);

// arrastar banner para o lado (touch e mouse)
(function () {
  var el = document.getElementById("slider"), startX = 0, dragging = false;
  if (!el) return;
  el.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  el.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { dx < 0 ? ir(i + 1) : ir(i - 1); }
  }, { passive: true });
  el.addEventListener("mousedown", function (e) { dragging = true; startX = e.clientX; });
  window.addEventListener("mouseup", function (e) {
    if (!dragging) return; dragging = false;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > 40) { dx < 0 ? ir(i + 1) : ir(i - 1); }
  });
})();

// carrossel
var tr = document.getElementById("trilho");
document.getElementById("ce").onclick = function () { tr.scrollBy(-450, 0); };
document.getElementById("cd").onclick = function () { tr.scrollBy(450, 0); };

// stories / vídeos da pasta ./video (.mp4)
var VIDEOS = [
  "Video Mostrando Sapatilhas.mp4",
  "Video Mostrando Polo Cinza Gola Branca.mp4",
  "Video Mostrando Camisa Polo Branca Gola Azul.mp4",
  "Video Mostrando Camisetas Polo.mp4",
  "Video Mostrando Calça.mp4",
  "Video Mostrando Casaco Preto.mp4",
  "Video Mostrando Kit Camisa e Bermuda Begge.mp4",
  "Video Mostrando Roupa de Ano novo.mp4"
];
var trk = document.getElementById("trk"), stw = document.getElementById("stories"), ACT = 4;
var ico = '<b class="st-fs" title="Tela cheia"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></b><b class="st-next" title="Próximo"><svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M5 4l10 8-10 8zM17 4h3v16h-3z"/></svg></b>';
VIDEOS.forEach(function (arq) {
  var d = document.createElement("div");
  d.className = "st";
  d.innerHTML = '<video src="./video/' + encodeURIComponent(arq) + '" muted loop playsinline preload="metadata"></video><div class="ctl">' + ico + '</div><div class="barra"><i></i></div>';
  trk.appendChild(d);
});
function syncVideos() {
  Array.prototype.forEach.call(trk.children, function (el, idx) {
    var v = el.querySelector("video");
    if (!v) return;
    if (idx === ACT) { v.play().catch(function () {}); }
    else { v.pause(); v.currentTime = 0; }
  });
}
function pos(el) { return stw.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2); }
function centra() {
  trk.classList.remove("anim");
  trk.style.transform = "translateX(" + pos(trk.children[ACT]) + "px)";
  syncVideos();
}
trk.children[ACT].classList.add("on");
centra();
function passo() {
  if (document.getElementById("home").hidden) return;
  var c = trk.children;
  c[ACT].classList.remove("on");
  var p = c[ACT + 1];
  p.classList.add("on");
  var vProx = p.querySelector("video");
  if (vProx) { vProx.play().catch(function () {}); }
  trk.classList.add("anim");
  trk.style.transform = "translateX(" + pos(p) + "px)";
  setTimeout(function () {
    trk.appendChild(trk.firstElementChild);
    centra();
  }, 850);
}
var cicloSt = setInterval(passo, 3000);
trk.addEventListener("click", function (e) {
  var fs = e.target.closest(".st-fs");
  if (fs) {
    var v = trk.children[ACT].querySelector("video");
    if (v && v.requestFullscreen) v.requestFullscreen().catch(function () {});
    return;
  }
  var nx = e.target.closest(".st-next");
  if (nx) {
    clearInterval(cicloSt);
    passo();
    cicloSt = setInterval(passo, 3000);
  }
});
window.addEventListener("resize", centra);

// flutuantes
document.getElementById("ok").onclick = function () { document.getElementById("cookies").style.display = "none"; };
document.getElementById("popX").onclick = function () { document.getElementById("pop").style.display = "none"; };
document.getElementById("bx").onclick = function () { this.style.display = "none"; document.getElementById("bola").style.display = "none"; };

// ===== páginas, filtros, ordenar, conta e contato =====
var C = [["Camisetas", "camisetas"], ["Bermudas", "bermudas"], ["Calças", "calcas"], ["Tênis", "tenis"], ["Jaquetas", "jaquetas"], ["Polo", "polo"], ["Roupas", "roupas"], ["Óculos", "oculos"], ["Boné", "bone"], ["Conjunto Verão", "conjunto-verao"]];
var M = [
  ["jaquetaBomber", "jaquetas roupas", "Preto fosca", "M G GG"],
  ["bobojaco", "jaquetas roupas", "Preto", "M G GG"],
  ["mizunoPretoCinza", "tenis", "Preto|Cinza", "38 39 40 41 42 43 44 45 46"],
  ["mizunoSorayama", "tenis", "Branco|Dourado|Prateado", "38 39 40 41 42 43 44 45 46"],
  ["calcaAlfaiataria", "calcas roupas", "Bege|Branco", "38 40 42 44 46"],
  ["jaquetaChicago", "jaquetas roupas", "Preto", "M G GG"],
  ["kitZaraAzul", "bermudas conjunto-verao roupas", "Azul marinho", "M G GG"],
  ["kitZaraBranco", "bermudas conjunto-verao roupas", "Branco", "M G GG"],
  ["kitZaraPreto", "bermudas conjunto-verao roupas", "Preto", "M G GG"],
  ["kitZaraRosa", "bermudas conjunto-verao roupas", "Rosa", "M G GG"],
  ["poloOldMoney", "polo roupas", "Bege|Branca|Preta|Doce de leite", "M G GG"],
  ["camisetaZaras", "camisetas roupas", "Preto|Branco", "M G GG"],
  ["tenisLvVerdeBranco", "tenis", "Verde|Branco", "38 39 40 41 42 43 44 45 46"],
  ["boneBossPretoAzul", "bone", "Preto|Azul esmeralda", "54,9cm a 61,5cm"],
  ["camisetaLacoste", "camisetas roupas", "Verde escuro|Bege|Branca", "M G GG"],
  ["camisaEva", "camisetas roupas", "Branca|Marrom claro", "M G GG"],
  ["tenisNikeBotinha", "tenis", "Vermelho|Azul|Branco|Preto", "38 39 40 41 42 43 44 45 46"],
  ["oculosDourado", "oculos", "Preto fosca|Dourado|Preto|Transparente", "Único"]
];
var VEND = "jaquetaBomber bobojaco mizunoPretoCinza mizunoSorayama calcaAlfaiataria jaquetaChicago poloOldMoney camisetaZaras camisetaLacoste camisaEva tenisLvVerdeBranco tenisNikeBotinha boneBossPretoAzul kitZaraAzul kitZaraBranco kitZaraPreto kitZaraRosa oculosDourado".split(" ");
var OR = [["preco-asc", "Preço: menor ao maior"], ["preco-desc", "Preço: maior ao menor"], ["az", "A - Z"], ["za", "Z - A"], ["novo", "Mais novo ao mais antigo"], ["velho", "Mais antigo ao mais novo"], ["vend", "Mais vendidos"]];
var q = function (i) { return document.getElementById(i); }, pg = q("pagina"), mg = q("mega"), ov = q("over"), gav = q("gav"), F = {}, slug = "";
var L = function (s, x) { return s ? s.split(x) : []; }, tk = function (s) {
  var ordem = ["M", "G", "GG", "54,9cm a 61,5cm"];
  var idx = ordem.indexOf(s);
  if (idx >= 0) return 1000 + idx;
  var n = parseFloat(String(s).replace(",", "."));
  return isNaN(n) ? 9999 : n;
};
var CH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.5"><path d="M9 4l8 8-8 8"/></svg>';
var ic = function (p) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
var IE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>';
var EYE_OFF = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#444" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
var EYE_ON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#444" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';

(function () {
  var st = document.createElement("style");
  st.textContent = ".jb-auth-wrap{max-width:460px;margin:0 auto;display:block}" +
    ".jb-auth-sub{font:700 18px/1.35 Sora,sans-serif;color:#111;margin:0 0 24px;display:block}" +
    ".jb-auth-fg{margin-bottom:18px;display:block}" +
    ".jb-auth-lbl{display:block!important;font-size:13.5px!important;color:#111!important;margin:0 0 7px!important;font-weight:400!important}" +
    ".jb-auth-iw{position:relative;display:flex!important;align-items:center;width:100%}" +
    ".jb-auth-in{display:block!important;width:100%!important;height:46px!important;min-height:46px!important;border:1px solid #bdbdbd!important;border-radius:3px!important;padding:0 42px 0 14px!important;margin:0!important;font:400 14px Inter,sans-serif!important;color:#222!important;background:#fff!important;outline:0!important;opacity:1!important;visibility:visible!important}" +
    ".jb-auth-in::placeholder{color:#a8a8a8!important;opacity:1!important}" +
    ".jb-auth-in.err{border-color:#d9534f!important;color:#c94a46!important}" +
    ".jb-auth-in.err::placeholder{color:#d9534f!important;opacity:1!important}" +
    ".jb-auth-eye{position:absolute!important;right:12px!important;top:50%!important;transform:translateY(-50%)!important;background:none!important;border:0!important;cursor:pointer!important;padding:4px!important;display:grid!important;place-items:center!important;z-index:2}" +
    ".jb-auth-ferr{display:block!important;color:#d9534f!important;font-size:13px!important;margin-top:6px!important}" +
    ".jb-auth-aerr{display:flex!important;align-items:center;gap:9px;border:1px solid #e38b88;border-radius:3px;padding:12px 14px;color:#d9534f;font-size:13.5px;background:#fff;margin-bottom:18px}" +
    ".jb-auth-aerr svg{flex:none}" +
    ".jb-auth-ok{display:flex!important;align-items:center;gap:9px;border:1px solid #2faa5a;border-radius:3px;padding:12px 14px;color:#1e7e46;font-size:13.5px;background:#f4fbf7;margin-bottom:18px}" +
    ".jb-auth-esq{display:block!important;text-align:right;font-size:13px;color:#111;text-decoration:underline;margin:8px 0 22px auto!important;cursor:pointer;background:none;border:0}" +
    ".jb-auth-btn{display:block!important;width:100%!important;height:50px!important;background:#050505!important;color:#fff!important;border:0!important;border-radius:3px!important;font:700 13px Sora,sans-serif!important;letter-spacing:.8px;text-transform:uppercase;cursor:pointer}" +
    ".jb-auth-btn:hover{background:#222!important}" +
    ".jb-auth-alt{display:block!important;text-align:center;margin-top:22px;font-size:13.5px;color:#111}" +
    ".jb-auth-alt a{text-decoration:underline;font-weight:500}" +
    ".jb-cf-box{width:292px;max-width:100%;margin:22px auto 20px;background:#2b2b2b;color:#fff;padding:12px 14px;display:flex!important;align-items:center;justify-content:space-between;gap:10px;border:1px solid #dcdcdc}" +
    ".jb-cf-l{display:flex!important;align-items:center;gap:12px;font-size:14px}" +
    ".jb-cf-dots{position:relative;width:24px;height:24px;flex:none}" +
    ".jb-cf-dots i{position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:#38b85c;animation:jbcfp 1.2s linear infinite}" +
    "@keyframes jbcfp{0%,100%{opacity:.25;transform:translate(var(--x),var(--y)) scale(.8)}50%{opacity:1;transform:translate(var(--x),var(--y)) scale(1.25)}}" +
    ".jb-cf-r{text-align:right;line-height:1.1}" +
    ".jb-cf-r b{display:block;font:800 10px Inter,sans-serif;letter-spacing:.4px}" +
    ".jb-cf-r span{font-size:9px;color:#ccc;text-decoration:underline}";
  document.head.appendChild(st);
})();

function cfBox(verificado) {
  var dots = "";
  for (var k = 0; k < 8; k++) {
    var ang = (k * 45) * Math.PI / 180, x = (Math.cos(ang) * 8).toFixed(1) + "px", y = (Math.sin(ang) * 8).toFixed(1) + "px";
    dots += '<i style="--x:' + x + ';--y:' + y + ';animation-delay:' + (k * 0.15) + 's"></i>';
  }
  return '<div class="jb-cf-box" id="cfBox"><div class="jb-cf-l"><span class="jb-cf-dots">' + (verificado ? '<span style="color:#38b85c;font-size:20px;line-height:24px;display:block;text-align:center">&#10003;</span>' : dots) + '</span><span id="cfTxt">' + (verificado ? 'Verificado' : 'Verificando...') + '</span></div><div class="jb-cf-r"><b>CLOUDFLARE</b><span>Privacidade &bull; Ajuda</span></div></div>';
}
function bindEyes(root) {
  root.querySelectorAll(".jb-auth-eye").forEach(function (btn) {
    btn.onclick = function () {
      var inp = btn.parentNode.querySelector("input");
      var show = inp.type === "password";
      inp.type = show ? "text" : "password";
      btn.innerHTML = show ? EYE_ON : EYE_OFF;
    };
  });
}
function getContas() {
  try { return JSON.parse(localStorage.getItem("jb_contas") || "[]"); } catch (e) { return []; }
}
function setContas(arr) {
  localStorage.setItem("jb_contas", JSON.stringify(arr));
}
function getSessao() {
  try { return JSON.parse(localStorage.getItem("jb_sessao") || "null"); } catch (e) { return null; }
}
function atualizarTopoConta() {
  var box = document.querySelector(".dir .login");
  if (!box) return;
  var s = getSessao();
  if (s && s.nome) {
    box.innerHTML = '<b>Olá, ' + s.nome.split(" ")[0] + '</b><a href="#sair" id="jbSairLink" style="font-size:11px;color:#c8934f;text-decoration:underline">Sair</a>';
    var slk = document.getElementById("jbSairLink");
    if (slk) slk.onclick = function (ev) { ev.preventDefault(); ev.stopPropagation(); localStorage.removeItem("jb_sessao"); atualizarTopoConta(); };
  } else {
    box.innerHTML = '<b>Faça login</b>Ou cadastre-se';
  }
}
(function () {
  var box = document.querySelector(".dir .login"), icU = document.querySelector(".dir svg");
  function irLogin(ev) {
    if (ev && ev.target && ev.target.id === "jbSairLink") return;
    location.hash = "#/login";
  }
  if (box) { box.style.cursor = "pointer"; box.addEventListener("click", irLogin); }
  if (icU) { icU.style.cursor = "pointer"; icU.addEventListener("click", irLogin); }
  atualizarTopoConta();
})();

function paginaLogin() {
  pg.innerHTML = '<div class="pg-w"><div class="bc"><a href="#/">Início</a> &nbsp;&gt;&nbsp; Minha Conta &nbsp;&gt;&nbsp; Login</div>' +
    '<div class="pg-t"><h1>Iniciar sessão</h1></div>' +
    '<div class="jb-auth-wrap">' +
      '<div id="lgAlert"></div>' +
      '<form id="lgForm" novalidate>' +
        '<div class="jb-auth-fg"><label class="jb-auth-lbl" for="lgEmail">E-mail</label><div class="jb-auth-iw"><input class="jb-auth-in" id="lgEmail" type="email" placeholder="ex.: seuemail@email.com.br"></div></div>' +
        '<div class="jb-auth-fg"><label class="jb-auth-lbl" for="lgSenha">Senha</label><div class="jb-auth-iw"><input class="jb-auth-in" id="lgSenha" type="password" placeholder="ex.: suasenha"><button type="button" class="jb-auth-eye" aria-label="Mostrar senha">' + EYE_OFF + '</button></div>' +
          '<button type="button" class="jb-auth-esq" id="lgEsq">Esqueceu a senha?</button></div>' +
        '<button type="submit" class="jb-auth-btn">INICIAR SESSÃO</button>' +
        '<div class="jb-auth-alt">Não possui uma conta ainda? <a href="#/cadastro">Criar uma conta</a></div>' +
      '</form>' +
    '</div></div>';
  bindEyes(pg);
  q("lgEsq").onclick = function () {
    q("lgAlert").innerHTML = '<div class="jb-auth-ok">' + IE + '<span>Se o e-mail estiver cadastrado, enviaremos instruções para redefinir sua senha.</span></div>';
  };
  q("lgForm").onsubmit = function (e) {
    e.preventDefault();
    var emIn = q("lgEmail"), snIn = q("lgSenha"), al = q("lgAlert");
    var em = emIn.value.trim(), sn = snIn.value;
    emIn.classList.remove("err"); snIn.classList.remove("err"); al.innerHTML = "";
    var contas = getContas();
    var achou = contas.some(function (c) { return c.email.toLowerCase() === em.toLowerCase() && c.senha === sn; });
    if (!achou) {
      emIn.classList.add("err"); snIn.classList.add("err");
      al.innerHTML = '<div class="jb-auth-aerr">' + IE + '<span>Esses dados estão incorretos. Verificou se eles estão bem escritos?</span></div>';
      return;
    }
    var user = contas.filter(function (c) { return c.email.toLowerCase() === em.toLowerCase(); })[0];
    localStorage.setItem("jb_sessao", JSON.stringify({ nome: user.nome, email: user.email }));
    atualizarTopoConta();
    al.innerHTML = '<div class="jb-auth-ok">' + IE + '<span>Sessão iniciada com sucesso! Redirecionando...</span></div>';
    setTimeout(function () { location.hash = "#/"; }, 800);
  };
}

function paginaCadastro() {
  pg.innerHTML = '<div class="pg-w"><div class="bc"><a href="#/">Início</a> &nbsp;&gt;&nbsp; Minha Conta &nbsp;&gt;&nbsp; Cadastre-se</div>' +
    '<div class="pg-t"><h1>Criar uma conta</h1></div>' +
    '<div class="jb-auth-wrap">' +
      '<h2 class="jb-auth-sub">Compre mais rápido e acompanhe seus pedidos em um só lugar!</h2>' +
      '<div id="cdAlert"></div>' +
      '<form id="cdForm" novalidate>' +
        '<div class="jb-auth-fg" id="fgNome"><label class="jb-auth-lbl" for="cdNome">Nome completo</label><div class="jb-auth-iw"><input class="jb-auth-in" id="cdNome" type="text" placeholder="ex.: Maria Perez"></div></div>' +
        '<div class="jb-auth-fg" id="fgEmail"><label class="jb-auth-lbl" for="cdEmail">E-mail</label><div class="jb-auth-iw"><input class="jb-auth-in" id="cdEmail" type="email" placeholder="ex.: reunome@email.com.br"></div></div>' +
        '<div class="jb-auth-fg" id="fgTel"><label class="jb-auth-lbl" for="cdTel">Telefone (opcional)</label><div class="jb-auth-iw"><input class="jb-auth-in" id="cdTel" type="tel" placeholder="ex.: 11971923030"></div></div>' +
        '<div class="jb-auth-fg" id="fgSenha"><label class="jb-auth-lbl" for="cdSenha">Senha</label><div class="jb-auth-iw"><input class="jb-auth-in" id="cdSenha" type="password" placeholder="ex.: suasenha"><button type="button" class="jb-auth-eye" aria-label="Mostrar senha">' + EYE_OFF + '</button></div></div>' +
        '<div class="jb-auth-fg" id="fgConf"><label class="jb-auth-lbl" for="cdConf">Confirmar senha</label><div class="jb-auth-iw"><input class="jb-auth-in" id="cdConf" type="password" placeholder="ex.: suasenha"><button type="button" class="jb-auth-eye" aria-label="Mostrar senha">' + EYE_OFF + '</button></div></div>' +
        cfBox(false) +
        '<button type="submit" class="jb-auth-btn">CRIAR UMA CONTA</button>' +
        '<div class="jb-auth-alt">Já possui uma conta? <a href="#/login">Iniciar sessão</a></div>' +
      '</form>' +
    '</div></div>';
  bindEyes(pg);
  var cfOk = false;
  setTimeout(function () {
    var b = q("cfBox");
    if (b) { cfOk = true; b.outerHTML = cfBox(true); }
  }, 1600);

  function setCampoErro(fgId, inpId, msg) {
    var fg = q(fgId), inp = q(inpId);
    inp.classList.add("err");
    var d = document.createElement("div");
    d.className = "jb-auth-ferr";
    d.textContent = msg;
    fg.appendChild(d);
  }

  q("cdForm").onsubmit = function (e) {
    e.preventDefault();
    pg.querySelectorAll(".jb-auth-ferr").forEach(function (el) { el.remove(); });
    pg.querySelectorAll(".jb-auth-in.err").forEach(function (el) { el.classList.remove("err"); });
    q("cdAlert").innerHTML = "";

    var nm = q("cdNome").value.trim();
    var em = q("cdEmail").value.trim();
    var tel = q("cdTel").value.trim();
    var sn = q("cdSenha").value;
    var cf = q("cdConf").value;
    var ok = true;

    if (!nm) { setCampoErro("fgNome", "cdNome", "Usamos seu nome para identificar seus pedidos."); ok = false; }
    if (!em || !/^\S+@\S+\.\S+$/.test(em)) { setCampoErro("fgEmail", "cdEmail", "Precisamos de um e-mail válido para criar sua conta."); ok = false; }
    if (!sn) { setCampoErro("fgSenha", "cdSenha", "Precisamos de uma senha para registrá-lo."); ok = false; }
    else if (sn.length < 4) { setCampoErro("fgSenha", "cdSenha", "A senha deve ter pelo menos 4 caracteres."); ok = false; }
    if (!cf) { setCampoErro("fgConf", "cdConf", "Confirme sua senha para continuar."); ok = false; }
    else if (sn !== cf) { setCampoErro("fgConf", "cdConf", "As senhas não coincidem."); ok = false; }

    if (!ok) return;
    if (!cfOk) { q("cdAlert").innerHTML = '<div class="jb-auth-aerr">' + IE + '<span>Aguarde a verificação de segurança terminar.</span></div>'; return; }

    var contas = getContas();
    var jaExiste = contas.some(function (c) { return c.email.toLowerCase() === em.toLowerCase(); });
    if (jaExiste) {
      setCampoErro("fgEmail", "cdEmail", "Este e-mail já possui uma conta cadastrada.");
      return;
    }

    contas.push({ nome: nm, email: em, tel: tel, senha: sn });
    setContas(contas);
    localStorage.setItem("jb_sessao", JSON.stringify({ nome: nm, email: em }));
    atualizarTopoConta();
    q("cdAlert").innerHTML = '<div class="jb-auth-ok">' + IE + '<span>Conta criada com sucesso! Redirecionando...</span></div>';
    setTimeout(function () { location.hash = "#/"; }, 800);
  };
}

function lk(n, sub) { var c = C[n]; return '<a' + (sub ? ' class="sub"' : '') + ' href="#/categoria/' + c[1] + '">' + c[0] + '</a>'; }
mg.innerHTML = [[0, 1, 2], [3, "s"], [4, 5, 6], [7, 8, 9]].map(function (col) { return '<div>' + col.map(function (n) { return n === "s" ? lk(3, 1) : lk(n); }).join("") + '</div>'; }).join("");

// menu abre ao passar o mouse
var mb = document.querySelector(".menu-bar"), tm, ab = function () { clearTimeout(tm); mg.classList.add("on"); }, fc = function () { tm = setTimeout(function () { mg.classList.remove("on"); }, 180); };
q("catBtn").onmouseenter = ab; q("lkProd").onmouseenter = ab; mg.onmouseenter = ab; mb.onmouseleave = fc;
document.querySelectorAll(".links a:not(#lkProd)").forEach(function (a) { a.onmouseenter = fc; });
q("catBtn").onclick = function () { matchMedia("(hover:none)").matches ? mg.classList.toggle("on") : ab(); };
mg.onclick = function () { mg.classList.remove("on"); };

function bloco(t, h) { return '<div class="fb"><button>' + t + CH + '</button><div class="op">' + h + '</div></div>'; }
function chk(k, v) { return '<label><input type="checkbox" class="sq" data-k="' + k + '" value="' + v + '">' + v + '</label>'; }
function num(v) { return parseFloat(String(v).replace(",", ".")); }

function prod(s) {
  slug = s; F = { cor: [], tam: [], min: "", max: "", ord: "vend" };
  var c = C.filter(function (x) { return x[1] === s; })[0], t = c ? (c[0] === c[0].toUpperCase() ? c[0][0] + c[0].slice(1).toLowerCase() : c[0]) : "Produtos",
  base = M.filter(function (m) { return !s || m[1].split(" ").indexOf(s) >= 0; }), cores = [], tams = [], pr = [];
  base.forEach(function (m) { L(m[2], "|").forEach(function (x) { if (cores.indexOf(x) < 0) cores.push(x); }); L(m[3], " ").forEach(function (x) { if (tams.indexOf(x) < 0) tams.push(x); }); if (P[m[0]]) pr.push(P[m[0]][1]); });
  if (!pr.length) pr.push(0);
  cores.sort(function (a, b) { return a.localeCompare(b, "pt"); }); tams.sort(function (a, b) { return tk(a) - tk(b); });
  pg.innerHTML = '<div class="pg-w"><div class="bc"><a href="#/">Início</a> &nbsp;&gt;&nbsp; ' + t + '</div><div class="pg-t"><h1>' + t + '</h1><button class="ord" id="ord"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4"/></svg>Ordenar</button></div><div class="lay"><aside>' +
    bloco("Categorias", C.map(function (x) { return '<a class="' + (x[1] === s ? "at" : "") + '" href="#/categoria/' + x[1] + '">' + x[0] + '</a>'; }).join("")) +
    (cores.length ? bloco("Cor", cores.map(function (x) { return chk("cor", x); }).join("")) : "") +
    (tams.length ? bloco("Tamanho", tams.map(function (x) { return chk("tam", x); }).join("")) : "") +
    '<div class="fb pr2"><h6>PREÇO</h6><div class="lin"><label><span>De</span><input id="pmin" placeholder="' + Math.min.apply(null, pr) + '"></label><label><span>Até</span><input id="pmax" placeholder="' + Math.max.apply(null, pr) + '"></label><button id="pap">APLICAR</button></div></div></aside><div class="gp" id="gp"></div></div></div>';
  pg.querySelectorAll(".fb>button").forEach(function (b) { b.onclick = function () { b.parentNode.classList.toggle("on"); }; });
  pg.querySelectorAll(".op input").forEach(function (i) { i.onchange = function () { var a = F[i.dataset.k]; if (i.checked) a.push(i.value); else a.splice(a.indexOf(i.value), 1); grade(); }; });
  var pn = q("pmin"), px = q("pmax"), pb = q("pap");
  pn.oninput = px.oninput = function () { pb.classList.toggle("ok", !!(pn.value || px.value)); };
  pb.onclick = function () { F.min = pn.value; F.max = px.value; grade(); };
  q("ord").onclick = abreOrd; grade();
}
function grade() {
  var a = num(F.min), b = num(F.max), l = M.filter(function (m) {
    return P[m[0]] && (!slug || m[1].split(" ").indexOf(slug) >= 0) && (!F.cor.length || F.cor.some(function (c) { return L(m[2], "|").indexOf(c) >= 0; })) && (!F.tam.length || F.tam.some(function (t) { return L(m[3], " ").indexOf(t) >= 0; })) &&
      (isNaN(a) || P[m[0]][1] >= a) && (isNaN(b) || P[m[0]][1] <= b);
  });
  var K = { vend: function (m) { return VEND.indexOf(m[0]); }, novo: function (m) { return M.indexOf(m); }, velho: function (m) { return -M.indexOf(m); }, "preco-asc": function (m) { return P[m[0]][1]; }, "preco-desc": function (m) { return -P[m[0]][1]; } }[F.ord];
  l.sort(F.ord === "az" ? function (x, y) { return P[x[0]][0].localeCompare(P[y[0]][0], "pt"); } : F.ord === "za" ? function (x, y) { return P[y[0]][0].localeCompare(P[x[0]][0], "pt"); } : function (x, y) { return K(x) - K(y); });
  q("gp").innerHTML = l.map(function (m) { return card(m[0], m[0] === "oculosDourado"); }).join("") || '<div class="vazio">Nenhum produto encontrado com esses filtros.</div>';
  attachAllImgFallbacks(q("gp"));
}
function abreOrd() {
  q("gop").innerHTML = OR.map(function (o) { return '<label><input type="checkbox" class="sq" value="' + o[0] + '"' + (F.ord === o[0] ? " checked" : "") + '>' + o[1] + '</label>'; }).join("");
  q("gop").querySelectorAll("input").forEach(function (i) { i.onchange = function () { F.ord = i.value; grade(); fechaOrd(); }; });
  ov.classList.add("on"); gav.classList.add("on");
}
function fechaOrd() { ov.classList.remove("on"); gav.classList.remove("on"); q("cartGav").classList.remove("on"); }
ov.onclick = q("gx").onclick = fechaOrd;

function contato() {
  pg.innerHTML = '<div class="pg-w"><div class="bc"><a href="#/">Início</a> &nbsp;&gt;&nbsp; Contato</div><div class="pg-t"><h1>Contato</h1></div><div class="ct"><div><p>Ficou alguma duvida? Nos chame no Whatsapp</p><ul>' +
    '<li>' + ic('<path d="M3 21l1.6-4.8A9 9 0 118 19.6z"/>') + '<a href="https://wa.me/5511960702935" target="_blank" rel="noopener">5511960702935</a></li>' +
    '<li>' + ic('<path d="M5 3h4l2 5-2.500 1.500a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>') + '1196070-2935</li>' +
    '<li>' + ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>') + 'jhon9488@hotmail.com</li>' +
    '<li>' + ic('<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>') + 'AVENIDA NORDESTINA, 6126B</li>' +
    '<li>' + ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>') + 'Aberto das 10h às 20h</li></ul></div>' +
    '<form class="fm" id="fm" novalidate><div class="err" id="err"></div><label>Nome</label><input id="fn" placeholder="ex.: Maria Perez"><label>E-mail</label><input id="fe" type="email" placeholder="ex.: seuemail@email.com.br"><label>Telefone</label><input id="ft" placeholder="ex.: 11971923030"><label>Mensagem</label><textarea id="fg" placeholder="ex.: Sua mensagem"></textarea>' +
    '<div class="rob" id="rob"><span class="sp"></span><span>Verificando...</span></div><button class="env" type="submit">ENVIAR</button></form></div></div>';
  var rb = q("rob"), er = q("err");
  setTimeout(function () { if (rb.isConnected) { rb.className = "rob ok"; rb.innerHTML = '<span class="sp ok">&#10003;</span><span>Verificado</span>'; } }, 1800);
  q("fm").onsubmit = function (e) {
    e.preventDefault(); var n = q("fn").value.trim(), em = q("fe").value.trim();
    if (!n || !/^\S+@\S+\.\S+$/.test(em)) { er.className = "err on"; er.innerHTML = IE + "Precisamos do seu nome e um e-mail para poder te responder."; return; }
    if (!rb.classList.contains("ok")) { er.className = "err on"; er.innerHTML = IE + "Aguarde a verificação para continuar."; return; }
    window.open("https://wa.me/5511960702935?text=" + encodeURIComponent("Olá! Sou " + n + " (" + em + "). Tel: " + q("ft").value + ". " + q("fg").value), "_blank");
    this.reset(); er.className = "err on suc"; er.innerHTML = IE + "Mensagem enviada! Abrimos o WhatsApp para você concluir o envio.";
  };
}

// ===== CARRINHO, MODAIS E CHECKOUT =====
const FRETE_GRATIS = 500;
const LOJA = { end: "Avenida Nordestina, 6126B, São Paulo - SP, 08431-585", hor: "Segunda a sexta, das 10h às 20h" };
const CUPONS = { PRIMEIRACOMPRA: 5 }; // código: % de desconto
const SHIP = [ // p = preço, d = dias úteis, sp = só São Paulo capital
  { id: "sedex", n: "Correios SEDEX", p: 11.02, d: 2 },
  { id: "loggi", n: "Loggi Econômico", p: 12.49, d: 3 },
  { id: "flex", n: "VIA MOTOBOY FLEX - RECEBA NO MESMO DIA EM SP ATÉ ÀS 21:00 COMPRANDO ATÉ ÀS 12:00", p: 20, d: 0, sp: 1 },
  { id: "moto", n: "MOTOBOY PARTICULAR OU UBER", p: 0, d: 0, sp: 1, comb: 1 },
  { id: "jadE", n: "Jadlog Econômico", p: 35.76, d: 5 },
  { id: "jadR", n: "Jadlog Rápido", p: 20.22, d: 4 },
  { id: "pac", n: "Correios PAC", p: 17, d: 8 }
];
const PIN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" style="vertical-align:-3px;margin-right:8px"><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';

let CK = { cart: [], cep: "", end: null, ship: "", retira: false, cupom: "", dados: {}, ped: null };
try { Object.assign(CK, JSON.parse(localStorage.getItem("jb_ck") || "{}")); } catch (e) {}
let MP = null, fase = 1, cupomOpen = false;

const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dig = s => String(s || "").replace(/\D/g, "");
const maskCep = v => { v = dig(v).slice(0, 8); return v.length > 5 ? v.slice(0, 5) + "-" + v.slice(5) : v; };
const maskDoc = v => {
  v = dig(v).slice(0, 14);
  if (v.length <= 11) return v.replace(/^(\d{3})(\d)/, "$1.$2").replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
  return v.replace(/^(\d{2})(\d)/, "$1.$2").replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3").replace(/^(\d{2})\.(\d{3})\.(\d{3})(\d)/, "$1.$2.$3/$4").replace(/(\d{4})(\d)/, "$1-$2");
};
const clamp = v => Math.min(999, Math.max(1, parseInt(v, 10) || 1));
const sub = () => CK.cart.reduce((a, it) => a + it.p * it.q, 0);
const desc = () => (CK.cupom && CUPONS[CK.cupom]) ? sub() * CUPONS[CK.cupom] / 100 : 0;
const gratis = () => sub() - desc() >= FRETE_GRATIS;
const opcoes = () => CK.end ? SHIP.filter(o => !o.sp || /^são paulo$/i.test(CK.end.localidade)) : [];
const preco = o => (gratis() && o.id === "pac") ? 0 : o.p;
const shipSel = () => CK.retira ? { n: "Retirar na loja", p: 0 } : (SHIP.filter(o => o.id === CK.ship)[0] || null);
const salva = () => { try { localStorage.setItem("jb_ck", JSON.stringify(CK)); } catch (e) {} badge(); };
const badge = () => { q("qtd").textContent = CK.cart.reduce((a, it) => a + it.q, 0); };
const foto = (k, i) => { const f = getProdFotos(k); return imgUrl(f[i] || f[0], k + "_" + i); };
const imgT = (k, i, c) => '<img ' + (c ? 'class="' + c + '" ' : "") + 'src="' + foto(k, i) + '" data-k="' + k + '" data-i="' + i + '" alt="">';
const fb = root => root.querySelectorAll("img[data-k]").forEach(im => { const f = getProdFotos(im.dataset.k), b = f[+im.dataset.i] || f[0]; if (b) bindImgFallback(im, b, im.dataset.k + "_" + im.dataset.i); });
const variacao = it => esc([it.t, it.c].filter(Boolean).join(", "));
const qty = (v, sm, at) => '<div class="jb-qty-box' + (sm ? " sm" : "") + '"><button type="button" class="jb-qty-btn" data-d="-1" aria-label="Diminuir">&#8249;</button><input class="jb-qty-in" inputmode="numeric" value="' + v + '" ' + (at || "") + '><button type="button" class="jb-qty-btn" data-d="1" aria-label="Aumentar">&#8250;</button></div>';
const ckErrBox = t => '<div class="chk-err-box">' + IE + "<span>" + t + "</span></div>";
function chega(o) {
  if (o.comb) return "Combine o horário pelo WhatsApp";
  if (!o.d) return "Chega hoje";
  const d = new Date(); let n = o.d;
  while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; }
  return "Chega " + d.toLocaleDateString("pt-BR", { weekday: "long" }) + ", " + d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}
function fecha(id) { const m = q(id); m.classList.add("closing"); setTimeout(() => { m.hidden = true; m.classList.remove("closing"); }, 280); }

// ----- modal do produto -----
function opts(k) {
  const m = M.filter(x => x[0] === k)[0], p = P[k], nf = getProdFotos(k).length;
  const tam = m ? (m[3].indexOf("cm") >= 0 ? [m[3]] : L(m[3], " ")) : ["P", "M", "G", "GG"];
  const cores = p[5] ? p[5].map(c => ({ n: c.label, i: c.idx })) : (m && m[2] ? L(m[2], "|").map((n, i) => ({ n: n, i: Math.min(i, nf - 1) })) : []);
  return { tam: tam, cores: cores };
}
function abreProd(k, idx) {
  const o = opts(k);
  MP = { k: k, tam: o.tam[0] || "", cor: o.cores.length ? (o.cores.filter(c => c.i === idx)[0] || o.cores[0]) : null, q: 1 };
  renderProd(); q("prodModal").hidden = false;
}
function renderProd() {
  const p = P[MP.k], o = opts(MP.k), ci = MP.cor ? MP.cor.i : 0;
  q("prodModalContent").innerHTML = '<div>' + imgT(MP.k, ci, "jb-prod-foto") + '</div><div><div class="jb-prod-tit">' + esc(p[0]) + '</div><div class="jb-prod-pr">' + brl(p[1]) + (p[2] ? "<s>" + brl(p[2]) + "</s>" : "") + '</div>' +
    '<span class="jb-opt-lbl">Tamanho: <span>' + esc(MP.tam) + '</span></span><div class="jb-opt-row">' + o.tam.map(t => '<button type="button" class="jb-tam-btn' + (t === MP.tam ? " on" : "") + '" data-t="' + esc(t) + '">' + esc(t) + '</button>').join("") + '</div>' +
    (o.cores.length ? '<span class="jb-opt-lbl">Cor: <span>' + esc(MP.cor.n) + '</span></span><div class="jb-opt-row">' + o.cores.map((c, n) => '<button type="button" class="jb-cor-btn' + (c.n === MP.cor.n ? " on" : "") + '" data-c="' + n + '">' + esc(c.n) + '</button>').join("") + '</div>' : "") +
    '<span class="jb-opt-lbl">Quantidade</span><div class="jb-buy-row">' + qty(MP.q, 0, 'data-m="1"') + '<button type="button" class="jb-buy-btn" id="pmBuy">Comprar</button></div></div>';
  fb(q("prodModalContent"));
}
function addCart() {
  const p = P[MP.k], it = { k: MP.k, n: p[0], p: p[1], t: MP.tam, c: MP.cor ? MP.cor.n : "", i: MP.cor ? MP.cor.i : 0, q: MP.q };
  const ex = CK.cart.filter(x => x.k === it.k && x.t === it.t && x.c === it.c)[0];
  if (ex) ex.q = Math.min(999, ex.q + it.q); else CK.cart.push(it);
  salva(); fecha("prodModal");
  setTimeout(() => {
    q("addedModalContent").innerHTML = '<div class="jb-added-ico">&#10003;</div><div class="jb-added-tit">Produto adicionado ao carrinho!</div><div class="jb-added-sub">' + esc(it.n) + ' (' + variacao(it) + ') &times; ' + it.q + '</div><div class="jb-added-acts"><button type="button" class="jb-btn-sec" data-act="cont">Continuar comprando</button><button type="button" class="jb-btn-pri" data-act="fin">Finalizar compra</button></div>';
    q("addedModal").hidden = false;
  }, 300);
}

// ----- CEP -----
async function buscaCep(raw) {
  const c = dig(raw);
  if (c.length !== 8) return { erro: "CEP inválido. Digite os 8 números do seu CEP." };
  try {
    const j = await (await fetch("https://viacep.com.br/ws/" + c + "/json/")).json();
    if (j.erro) return { erro: "CEP inválido. Confira o número digitado e tente novamente." };
    return { ok: j };
  } catch (e) { return { erro: "Não foi possível consultar o CEP agora. Tente novamente." }; }
}
function aplicaCep(j) {
  CK.cep = dig(j.cep); CK.end = { rua: j.logradouro, bairro: j.bairro, localidade: j.localidade, uf: j.uf }; CK.retira = false;
  if (!opcoes().some(o => o.id === CK.ship)) CK.ship = opcoes()[0].id;
  salva();
}
function shipHtml() {
  if (!CK.end) return "";
  const T = '<div class="chk-sec-t" style="margin:14px 0 4px;font-size:12px">';
  return T + 'Envio em domicílio</div>' + opcoes().map(o => { const p = preco(o); return '<div class="ship-opt' + (!CK.retira && CK.ship === o.id ? " on" : "") + '" data-ship="' + o.id + '"><div><strong>' + esc(o.n) + '</strong><small>' + chega(o) + '</small></div><span class="ship-price">' + (o.comb ? "A combinar" : p ? brl(p) : "Grátis") + '</span></div>'; }).join("") +
    T + 'Retirar em</div><div class="ship-opt' + (CK.retira ? " on" : "") + '" data-ret="1"><div><strong>JB OUTLET - ' + esc(LOJA.end) + '</strong><small>' + LOJA.hor + '</small></div><span class="ship-price">Grátis</span></div>';
}

// ----- gaveta do carrinho -----
function abreCarrinho() { renderCart(); q("cartGav").classList.add("on"); ov.classList.add("on"); }
function renderCart() {
  const B = q("cartBody");
  if (!CK.cart.length) { B.innerHTML = '<p class="vazio">Seu carrinho está vazio.</p>'; return; }
  const s = sub(), d = desc(), falta = Math.max(0, FRETE_GRATIS - (s - d)), sh = shipSel(), fr = sh ? preco(sh) : 0;
  B.innerHTML = CK.cart.map((it, n) => '<div class="c-item">' + imgT(it.k, it.i) + '<div><div class="c-item-tit">' + esc(it.n) + '</div><div class="c-item-var">(' + variacao(it) + ')</div>' + qty(it.q, 1, 'data-i="' + n + '"') + '</div><div class="c-item-r"><div class="c-item-pr">' + brl(it.p * it.q) + '</div><button type="button" class="c-del" data-del="' + n + '" aria-label="Remover">&#128465;</button></div></div>').join("") +
    '<div class="frete-box"><div class="frete-txt"><span>' + (falta ? "Faltam <b>" + brl(falta) + "</b> para frete grátis" : "<b>Você ganhou frete grátis!</b>") + '</span><svg width="22" height="22"><use href="#truck"/></svg></div><div class="frete-bar"><i style="width:' + Math.min(100, (s - d) / FRETE_GRATIS * 100) + '%"></i></div><div class="cep-msg" style="color:#777">Frete grátis a partir de ' + brl(FRETE_GRATIS) + '</div></div>' +
    '<div class="cep-box"><label for="cgCep">Calcular frete e prazo</label><div class="cep-row"><input id="cgCep" data-mk="cep" inputmode="numeric" maxlength="9" placeholder="00000-000" value="' + maskCep(CK.cep) + '"><button type="button" id="cgCepBt">Calcular</button></div><div class="cep-msg" id="cgCepMsg">' + (CK.end ? "Entregas para o CEP <b>" + maskCep(CK.cep) + "</b> - " + esc(CK.end.localidade) + "/" + esc(CK.end.uf) : "") + '</div>' + shipHtml() + '</div>' +
    '<div class="cupom-wrap' + (cupomOpen ? " open" : "") + '"><button type="button" class="cupom-toggle" id="cpTog">Cupom de desconto <span class="cupom-arrow">&#9660;</span></button><div class="cupom-panel"><div class="cep-row"><input id="cpIn" placeholder="Digite seu cupom" value="' + esc(CK.cupom) + '"><button type="button" id="cpBt">Aplicar</button></div><div class="cep-msg" id="cpMsg">' + (CK.cupom ? "Cupom " + esc(CK.cupom) + " aplicado: " + CUPONS[CK.cupom] + "% de desconto." : "") + '</div></div></div>' +
    '<div class="cart-tot"><div class="cart-tot-l"><span>Subtotal</span><span>' + brl(s) + '</span></div>' + (d ? '<div class="cart-tot-l"><span>Desconto (' + esc(CK.cupom) + ')</span><span>-' + brl(d) + '</span></div>' : "") + (sh ? '<div class="cart-tot-l"><span>Frete</span><span>' + (sh.comb ? "A combinar" : fr ? brl(fr) : "Grátis") + '</span></div>' : "") + '<div class="cart-tot-f"><span>Total</span><span>' + brl(s - d + fr) + '</span></div><button type="button" class="cart-fin" id="cartFin">Finalizar compra</button></div>';
  fb(B);
}

// ----- checkout: entrega -----
function lerDados() {
  const D = CK.dados;
  [["ckEmail", "email"], ["ckNome", "nome"], ["ckSob", "sob"], ["ckTel", "tel"], ["ckNum", "num"], ["ckComp", "comp"], ["ckDoc", "doc"], ["ckRua", "rua"]].forEach(p => { const e = q(p[0]); if (e) D[p[1]] = e.value.trim(); });
  const sn = q("ckSemNum"); if (sn) D.semNum = sn.checked;
  salva();
}
function checkout() {
  if (!CK.cart.length) { pg.innerHTML = '<div class="pg-w"><div class="pg-t"><h1>Seu carrinho está vazio</h1></div><a class="chk-btn" href="#/" style="display:inline-grid;place-items:center">Voltar às compras</a></div>'; return; }
  fase = 1;
  pg.innerHTML = '<div class="pg-w"><div class="chk-steps"><span>Carrinho</span>&mdash;<span class="act">Entrega</span>&mdash;<span>Pagamento</span></div><div class="chk-layout"><div id="ckL"></div><aside class="chk-resumo" id="ckR"></aside></div></div>';
  ckL(); ckR();
}
function ckL() {
  const D = CK.dados, E = q("ckL"), e = CK.end;
  if (fase === 1) {
    E.innerHTML = '<div class="chk-sec"><div class="chk-sec-t">Dados de contato</div><div id="ckErr"></div><input class="chk-in" id="ckEmail" type="email" placeholder="E-mail" value="' + esc(D.email || "") + '"></div><div class="chk-sec"><div class="chk-sec-t">Entrega</div><input class="chk-in" id="ckCep" data-mk="cep" inputmode="numeric" maxlength="9" placeholder="CEP" value="' + maskCep(CK.cep) + '"><div id="ckCepErr"></div></div><button type="button" class="chk-btn" id="ckGo1">Continuar</button>';
    return;
  }
  E.innerHTML = '<div class="chk-sec"><div class="chk-sec-t">Dados de contato<a href="#" class="alt" data-alt="1">Alterar</a></div><div class="chk-addr-card">' + esc(D.email) + '</div></div>' +
    '<div class="chk-sec"><div class="chk-sec-t">Entrega<a href="#" class="alt" data-alt="1">Alterar: ' + maskCep(CK.cep) + '</a></div>' + shipHtml() + '</div>' +
    '<div class="chk-sec"><div class="chk-sec-t">Dados para entrega</div><input class="chk-in" id="ckNome" placeholder="Nome" value="' + esc(D.nome || "") + '"><input class="chk-in" id="ckSob" placeholder="Sobrenome" value="' + esc(D.sob || "") + '"><input class="chk-in" id="ckTel" type="tel" placeholder="Telefone com DDD" value="' + esc(D.tel || "") + '">' +
    (CK.retira ? "" : '<div class="chk-addr-card">' + PIN + (e.rua ? esc(e.rua) : '<input class="chk-in" id="ckRua" placeholder="Rua" value="' + esc(D.rua || "") + '">') + '<br><b>CEP ' + maskCep(CK.cep) + '</b> - ' + esc(e.bairro) + '<br>' + esc(e.localidade) + ' - ' + esc(e.uf) + '<a href="#" class="alt" data-alt="1" style="float:right">Alterar</a></div><div class="chk-num-row"><div class="chk-num-wrap"><input class="chk-in" id="ckNum" placeholder="Número" value="' + esc(D.num || "") + '"><label class="chk-sem-num"><input type="checkbox" id="ckSemNum"' + (D.semNum ? " checked" : "") + '>Sem número</label></div><input class="chk-in" id="ckComp" placeholder="Apto, Bloco, Referência, etc. (opcional)" value="' + esc(D.comp || "") + '"></div>') + '</div>' +
    '<div class="chk-sec"><div class="chk-sec-t">Dados para nota fiscal</div><input class="chk-in" id="ckDoc" data-mk="doc" inputmode="numeric" placeholder="CPF ou CNPJ" value="' + esc(maskDoc(D.doc || "")) + '"><label class="ck"><input type="checkbox" checked disabled> Usar as mesmas informações da entrega</label></div>' +
    '<div id="ckErr2"></div><button type="button" class="chk-btn" id="ckGo2">Continuar para pagamento</button>';
}
function ckR() {
  const s = sub(), d = desc(), sh = shipSel(), fr = sh ? preco(sh) : 0;
  q("ckR").innerHTML = CK.cart.map(it => '<div class="chk-res-item">' + imgT(it.k, it.i) + '<div style="flex:1;font-size:12.5px"><b>' + esc(it.n) + '</b><br><span style="color:#666">' + variacao(it) + ' &times; ' + it.q + '</span></div><b style="font-size:13px">' + brl(it.p * it.q) + '</b></div>').join("") +
    '<div class="chk-res-l"><span>Subtotal</span><span>' + brl(s) + '</span></div>' + (d ? '<div class="chk-res-l"><span>Desconto</span><span>-' + brl(d) + '</span></div>' : "") +
    '<div class="chk-res-l"><span>Frete</span><span>' + (sh ? (fr ? brl(fr) : "Grátis") : "—") + '</span></div><div class="chk-res-tot"><span>Total</span><span>' + brl(s - d + fr) + '</span></div>';
  fb(q("ckR"));
}
async function go1() {
  lerDados();
  const D = CK.dados, em = q("ckEmail"), cp = q("ckCep"), okE = /^\S+@\S+\.\S+$/.test(D.email || ""), cd = dig(cp.value);
  em.classList.toggle("err", !okE); cp.classList.remove("err"); q("ckErr").innerHTML = ""; q("ckCepErr").innerHTML = "";
  if (!okE && !cd) { cp.classList.add("err"); q("ckErr").innerHTML = ckErrBox("Preencha seu e-mail e o CEP para continuar."); return; }
  if (!okE) { q("ckErr").innerHTML = ckErrBox("Digite um e-mail válido para continuar."); return; }
  if (!cd) { cp.classList.add("err"); q("ckCepErr").innerHTML = ckErrBox("Digite o CEP de entrega para continuar."); return; }
  const r = (CK.end && CK.cep === cd) ? {} : await buscaCep(cd);
  if (r.erro) { cp.classList.add("err"); q("ckCepErr").innerHTML = ckErrBox(r.erro); return; }
  if (r.ok) aplicaCep(r.ok);
  fase = 2; ckL(); ckR();
}
function go2() {
  lerDados();
  const D = CK.dados, bad = [], need = (id, ok) => { const e = q(id); if (!e) return; e.classList.toggle("err", !ok); if (!ok) bad.push(id); };
  need("ckNome", !!D.nome); need("ckSob", !!D.sob); need("ckTel", dig(D.tel).length >= 10);
  if (!CK.retira) { need("ckNum", !!D.num || !!D.semNum); if (!CK.end.rua) need("ckRua", !!D.rua); }
  need("ckDoc", [11, 14].indexOf(dig(D.doc).length) >= 0);
  if (bad.length) { q("ckErr2").innerHTML = ckErrBox("Confira os campos destacados para continuar."); return; }
  location.hash = "#/pagamento";
}

// ----- Pix (QR Code + copia e cola) -----
// >>> PREENCHA COM OS DADOS DA LOJA <<<
const PIX = { chave: "COLOQUE_A_CHAVE_PIX_AQUI", nome: "JB OUTLET", cidade: "SAO PAULO" };
const pixConfigurado = () => PIX.chave.indexOf("COLOQUE") !== 0;
const tlv = (id, v) => id + String(v.length).padStart(2, "0") + v;
const semAcento = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 ]/g, "").toUpperCase();
function crc16(s) {
  let c = 0xFFFF;
  for (let i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (let j = 0; j < 8; j++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; }
  return c.toString(16).toUpperCase().padStart(4, "0");
}
function pixPayload(v, txid) {
  const p = tlv("00", "01") + tlv("01", "11") + tlv("26", tlv("00", "BR.GOV.BCB.PIX") + tlv("01", PIX.chave)) + tlv("52", "0000") + tlv("53", "986") + tlv("54", v.toFixed(2)) + tlv("58", "BR") +
    tlv("59", semAcento(PIX.nome).slice(0, 25)) + tlv("60", semAcento(PIX.cidade).slice(0, 15)) + tlv("62", tlv("05", txid)) + "6304";
  return p + crc16(p);
}

// ----- pagamento e pedido -----
function pagamento() {
  const D = CK.dados, sh = shipSel(), e = CK.end;
  if (!CK.cart.length || !D.nome || !e || !sh) { location.hash = "#/checkout"; return; }
  pg.innerHTML = '<div class="pg-w"><div class="chk-steps"><span>Carrinho</span>&mdash;<span>Entrega</span>&mdash;<span class="act">Pagamento</span></div><div class="chk-layout"><div>' +
    '<div class="chk-sec"><div class="chk-sec-t">Contato</div><div class="chk-addr-card">' + esc(D.email) + '</div></div>' +
    '<div class="chk-sec"><div class="chk-sec-t">Entrega<a href="#/checkout" class="alt">Alterar</a></div><div class="chk-addr-card">' + (CK.retira ? "<b>Retirar na loja</b><br>" + esc(LOJA.end) : esc(e.rua || D.rua) + ", " + esc(D.num || "s/n") + (D.comp ? " - " + esc(D.comp) : "") + "<br>CEP " + maskCep(CK.cep) + " - " + esc(e.bairro) + "<br>" + esc(e.localidade) + " - " + esc(e.uf)) + '</div><div class="chk-addr-card"><b>' + esc(sh.n) + '</b> - ' + (sh.comb ? "A combinar" : preco(sh) ? brl(preco(sh)) : "Grátis") + '<br><small>' + (CK.retira ? LOJA.hor : chega(sh)) + '</small></div></div>' +
    '<div class="chk-sec"><div class="chk-sec-t">Forma de pagamento</div><div class="pix-card"><b>Pix</b><p style="font-size:13px;margin:8px 0">Ao fazer o pedido, você recebe o QR Code e o Pix copia e cola para pagar.</p><div style="font-size:13px">Nome<br><b>' + esc(D.nome + " " + D.sob) + '</b><br>CPF/CNPJ<br><b>' + esc(maskDoc(D.doc)) + '</b></div></div></div>' +
    '<button type="button" class="chk-btn" id="faz">Fazer pedido</button></div><aside class="chk-resumo" id="ckR"></aside></div></div>';
  ckR();
}
function fazPedido() {
  const D = CK.dados, sh = shipSel(), e = CK.end, s = sub(), d = desc(), fr = preco(sh), n = Math.floor(1000 + Math.random() * 9000);
  const txt = "Olá! Fiz o pedido #" + n + " no site da JB Outlet.\n\n" + CK.cart.map(it => "• " + it.q + "x " + it.n + " (" + [it.t, it.c].filter(Boolean).join(", ") + ") - " + brl(it.p * it.q)).join("\n") +
    "\n\nSubtotal: " + brl(s) + (d ? "\nDesconto: -" + brl(d) : "") + "\nEntrega: " + sh.n + " - " + (fr ? brl(fr) : "Grátis") + "\nTotal: " + brl(s - d + fr) +
    "\n\nCliente: " + D.nome + " " + D.sob + "\nTel: " + D.tel + "\nE-mail: " + D.email + "\nCPF/CNPJ: " + maskDoc(D.doc) + "\n" +
    (CK.retira ? "Retirada na loja" : "Endereço: " + (e.rua || D.rua) + ", " + (D.num || "s/n") + (D.comp ? " - " + D.comp : "") + " - " + e.bairro + ", " + e.localidade + "/" + e.uf + " - CEP " + maskCep(CK.cep)) + "\n\nPagamento: Pix";
  CK.ped = { n: n, txt: txt, tot: s - d + fr, s: s, d: d, fr: fr, itens: CK.cart.slice(), pix: pixConfigurado() ? pixPayload(s - d + fr, "JB" + n) : "", exp: Date.now() + 30 * 60000,
    info: { email: D.email, nome: D.nome + " " + D.sob, tel: D.tel, end: CK.retira ? "" : (e.rua || D.rua) + ", " + (D.num || "s/n") + (D.comp ? " - " + D.comp : "") + " - CEP " + maskCep(CK.cep) + " - " + e.localidade + "/" + e.uf, forma: sh.n, chega: CK.retira ? LOJA.hor : chega(sh), data: new Date().toLocaleString("pt-BR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) } }; CK.cart = []; CK.cupom = ""; salva(); location.hash = "#/pedido";
}
let pixTm = null;
function pedidoPg() {
  const O = CK.ped; if (!O) { location.hash = "#/"; return; }
  const I = O.info || {}, ok = !!O.pix, wa = "https://wa.me/5511960702935?text=" + encodeURIComponent(O.txt + "\n\nJá realizei o pagamento, segue o comprovante.");
  pg.innerHTML = '<div class="pg-w"><div class="bc" style="color:#777">PEDIDO #' + O.n + '</div><div class="chk-layout"><div>' +
    '<div class="chk-card"><h3>' + (ok ? "Aguardando pagamento" : "Pedido recebido") + '</h3>' +
    (ok ? '<div class="pix-flex"><div class="pix-qrw"><div class="qr" id="pixQr"></div><div style="font-size:13px;margin-top:10px">Este código expirará em</div><div class="pix-timer" id="pixT">30:00</div></div><div class="pix-info"><button type="button" class="pix-copy" id="pixCopy">Copiar código Pix</button><input class="pix-code" id="pixCode" readonly value="' + esc(O.pix) + '"><p><b>Abra o aplicativo ou Internet Banking</b> para pagar</p><p>Na opção Pix, escolha <b>‘Ler QR Code’</b></p><p>Leia o QR Code ou, se preferir, <b>copie o código para Pix Copia e Cola.</b></p><p>Revise as informações e <b>confirme o pagamento.</b></p></div></div>'
      : '<p style="font-size:14px;margin-bottom:6px">Total: <b>' + brl(O.tot) + '</b>. Envie o pedido pelo WhatsApp da loja para receber o Pix e confirmar a compra.</p>') +
    '<a class="chk-btn" style="display:inline-grid;place-items:center;margin-top:16px" target="_blank" rel="noopener" href="' + wa + '">' + (ok ? "Já paguei, enviar comprovante" : "Enviar pedido no WhatsApp") + '</a></div>' +
    '<div class="chk-card"><h3>' + (I.end ? "Entrega" : "Retira em JB OUTLET") + '</h3><p style="font-size:14px;line-height:1.5">' + (I.end ? esc(I.end) + '<br><b>' + esc(I.forma) + '</b> - ' + esc(I.chega) : esc(LOJA.end) + '<br>' + LOJA.hor) + '</p></div><a href="#/" style="text-decoration:underline;font-size:13px">Voltar para a loja</a></div>' +
    '<aside><div class="chk-card">' + (O.itens || []).map(it => '<div class="chk-res-item">' + imgT(it.k, it.i) + '<div style="flex:1;font-size:12.5px">' + esc(it.n) + ' (' + variacao(it) + ') &times; ' + it.q + '</div><b style="font-size:13px">' + brl(it.p * it.q) + '</b></div>').join("") +
    '<div class="chk-res-l"><span>Subtotal</span><span>' + brl(O.s || O.tot) + '</span></div>' + (O.d ? '<div class="chk-res-l"><span>Desconto</span><span>-' + brl(O.d) + '</span></div>' : "") + '<div class="chk-res-l"><span>Custo de frete</span><span>' + (O.fr ? brl(O.fr) : "Grátis") + '</span></div><div class="chk-res-tot"><span>Total</span><span>' + brl(O.tot) + '</span></div></div>' +
    '<div class="chk-card"><h3 style="font-size:16px">Informações do pedido</h3><div style="font-size:12.5px;line-height:1.6;color:#444"><b>E-MAIL</b><br>' + esc(I.email) + '<br><b>DADOS DO CLIENTE</b><br>' + esc(I.nome) + '<br>' + esc(I.tel) + '<br><b>PEDIDO REALIZADO</b><br>' + esc(I.data) + '</div></div></aside></div></div>';
  fb(pg); clearInterval(pixTm);
  if (!ok) return;
  const t = () => { const el = q("pixT"); if (!el) { clearInterval(pixTm); return; } const r = Math.max(0, Math.round((O.exp - Date.now()) / 1000)); el.textContent = r ? String(Math.floor(r / 60)).padStart(2, "0") + ":" + String(r % 60).padStart(2, "0") : "Expirado"; };
  t(); pixTm = setInterval(t, 1000);
  if (window.QRCode) new QRCode(q("pixQr"), { text: O.pix, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.M });
  else q("pixQr").textContent = "QR Code indisponível. Use o Pix copia e cola.";
}

// ----- eventos -----
q("cartBtn").onclick = abreCarrinho;
q("cartX").onclick = fechaOrd;
q("prodModalX").onclick = () => fecha("prodModal");
q("addedModalX").onclick = () => fecha("addedModal");
["prodModal", "addedModal"].forEach(id => q(id).addEventListener("click", e => { if (e.target === q(id)) fecha(id); }));
document.addEventListener("click", e => {
  const T = e.target, cl = s => T.closest(s), emCarrinho = !!cl("#cartGav"); let b;
  const refresh = () => { if (emCarrinho) renderCart(); else if (q("ckL")) { lerDados(); ckL(); ckR(); } };
  if ((b = cl(".jb-qty-btn"))) { const i = b.parentNode.querySelector(".jb-qty-in"); i.value = clamp((parseInt(i.value, 10) || 1) + parseInt(b.dataset.d, 10)); i.dispatchEvent(new Event("change", { bubbles: true })); return; }
  if ((b = cl(".comprar"))) { const c = b.closest(".card"), st = uidState[c.dataset.uid]; abreProd(c.dataset.prod, st ? st.idx : 0); return; }
  if (MP && (b = cl(".jb-tam-btn"))) { MP.tam = b.dataset.t; renderProd(); return; }
  if (MP && (b = cl(".jb-cor-btn"))) { MP.cor = opts(MP.k).cores[+b.dataset.c]; renderProd(); return; }
  if (cl("#pmBuy")) { addCart(); return; }
  if ((b = cl("[data-act]"))) { fecha("addedModal"); if (b.dataset.act === "fin") setTimeout(abreCarrinho, 300); return; }
  if ((b = cl("[data-del]"))) { CK.cart.splice(+b.dataset.del, 1); salva(); if (emCarrinho) renderCart(); return; }
  if ((b = cl("[data-ship]"))) { CK.ship = b.dataset.ship; CK.retira = false; salva(); refresh(); return; }
  if (cl("[data-ret]")) { CK.retira = true; salva(); refresh(); return; }
  if (cl("[data-alt]")) { e.preventDefault(); lerDados(); fase = 1; ckL(); ckR(); return; }
  if (cl("#cpTog")) { cupomOpen = !cupomOpen; cl(".cupom-wrap").classList.toggle("open", cupomOpen); return; }
  if (cl("#cpBt")) { const c = q("cpIn").value.trim().toUpperCase(), m = q("cpMsg"); if (CUPONS[c]) { CK.cupom = c; salva(); cupomOpen = true; renderCart(); } else { m.className = "cep-msg err"; m.textContent = "Cupom inválido ou expirado."; } return; }
  if (cl("#cgCepBt")) { const m = q("cgCepMsg"); m.className = "cep-msg"; m.textContent = "Consultando..."; buscaCep(q("cgCep").value).then(r => { if (r.erro) { m.className = "cep-msg err"; m.textContent = r.erro; return; } aplicaCep(r.ok); renderCart(); }); return; }
  if (cl("#cartFin")) { fechaOrd(); if (location.hash === "#/checkout") rota(); else location.hash = "#/checkout"; return; }
  if (cl("#ckGo1")) { go1(); return; }
  if (cl("#ckGo2")) { go2(); return; }
  if ((b = cl("#pixCopy"))) { const i = q("pixCode"), fim = () => { b.textContent = "Código copiado!"; setTimeout(() => { b.textContent = "Copiar código Pix"; }, 2000); }; i.select(); if (navigator.clipboard) navigator.clipboard.writeText(i.value).then(fim, () => { document.execCommand("copy"); fim(); }); else { document.execCommand("copy"); fim(); } return; }
  if (cl("#faz")) { fazPedido(); }
});
document.addEventListener("input", e => {
  const t = e.target, mk = t.dataset && t.dataset.mk;
  if (mk === "cep") t.value = maskCep(t.value); else if (mk === "doc") t.value = maskDoc(t.value);
  else if (t.classList.contains("jb-qty-in")) t.value = t.value.replace(/\D/g, "").slice(0, 3);
});
document.addEventListener("change", e => {
  const t = e.target; if (!t.classList.contains("jb-qty-in")) return;
  t.value = clamp(t.value);
  if (t.dataset.m) { if (MP) MP.q = +t.value; }
  else if (t.dataset.i != null) { CK.cart[+t.dataset.i].q = +t.value; salva(); renderCart(); }
});
badge();

// ===== PESQUISA COM AUTOCOMPLETAR =====
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const buscaItens = M.filter(m => P[m[0]]).map(m => {
  const cats = L(m[1], " ").map(s => { const c = C.filter(x => x[1] === s)[0]; return c ? c[0] : ""; }).join(" ");
  return { k: m[0], nome: P[m[0]][0], hay: norm(P[m[0]][0] + " " + cats + " " + m[2].replace(/\|/g, " ")) };
});
const VOC = {}, STOP = ["com", "de", "da", "do", "das", "dos", "para", "por"];
const addV = (w, show) => { const n = norm(w); if (n.length >= 3 && STOP.indexOf(n) < 0 && !VOC[n]) VOC[n] = show; };
C.forEach(c => c[0].split(" ").forEach(w => addV(w, w)));
buscaItens.forEach(it => it.nome.split(/[^A-Za-zÀ-ÿ]+/).forEach(w => addV(w, w.charAt(0) + w.slice(1).toLowerCase())));
const VOCL = Object.keys(VOC).sort((a, b) => a.length - b.length || a.localeCompare(b));
const bBox = document.querySelector(".busca"), bIn = bBox.querySelector("input"), sug = document.createElement("div");
sug.className = "sug"; bBox.appendChild(sug);
bIn.setAttribute("autocomplete", "off"); bIn.setAttribute("enterkeyhint", "search");
function vaiBusca(t) {
  t = String(t || "").trim(); if (!t) return;
  sug.classList.remove("on"); bIn.blur();
  const h = "#/busca/" + encodeURIComponent(t);
  if (location.hash === h) rota(); else location.hash = h;
}
function sugere() {
  const toks = norm(bIn.value).split(/\s+/).filter(Boolean);
  if (!toks.length) { sug.classList.remove("on"); return; }
  const cats = C.filter(c => norm(c[0]).indexOf(norm(bIn.value.trim())) === 0).slice(0, 2);
  const prods = buscaItens.filter(it => toks.every(t => it.hay.indexOf(t) >= 0)).slice(0, 5);
  sug.innerHTML = cats.map(c => '<a href="#/categoria/' + c[1] + '"><b>' + esc(c[0]) + '</b><small>categoria</small></a>').join("") +
    prods.map(it => '<a href="#/busca/' + encodeURIComponent(it.nome) + '"><span>' + esc(it.nome) + '</span></a>').join("") ||
    '<a style="color:#888;pointer-events:none">Nenhum produto encontrado</a>';
  sug.classList.add("on");
}
bIn.addEventListener("input", ev => {
  const v = bIn.value;
  if (/^insert/.test(ev.inputType || "") && bIn.selectionStart === v.length) {
    const m = v.match(/(\S+)$/), pre = m ? norm(m[1]) : "";
    if (pre.length >= 2) {
      const w = VOCL.filter(x => x.indexOf(pre) === 0 && x !== pre)[0];
      if (w) { const add = w.slice(pre.length); bIn.value = v + add; bIn.setSelectionRange(v.length, v.length + add.length); }
    }
  }
  sugere();
});
bIn.addEventListener("keydown", ev => { if (ev.key === "Enter") { ev.preventDefault(); vaiBusca(bIn.value); } else if (ev.key === "Escape") sug.classList.remove("on"); });
bIn.addEventListener("focus", () => { if (bIn.value.trim()) sugere(); });
const lupa = bBox.querySelector("svg"); lupa.style.cursor = "pointer"; lupa.addEventListener("click", () => vaiBusca(bIn.value));
document.addEventListener("click", e => { if (!e.target.closest(".busca")) sug.classList.remove("on"); });
addEventListener("hashchange", () => sug.classList.remove("on"));
function busca(t) {
  const toks = norm(t).split(/\s+/).filter(Boolean), res = buscaItens.filter(it => toks.every(x => it.hay.indexOf(x) >= 0));
  bIn.value = t;
  pg.innerHTML = '<div class="pg-w"><div class="bc"><a href="#/">Início</a> &nbsp;&gt;&nbsp; Busca</div><div class="pg-t"><h1>Resultados para “' + esc(t) + '”</h1></div>' +
    (res.length ? '<div class="gp" id="gp">' + res.map(it => card(it.k, false)).join("") + '</div>' : '<div class="vazio">Nenhum produto encontrado para “' + esc(t) + '”. Tente outra palavra ou veja as <a href="#/produtos" style="text-decoration:underline">categorias</a>.</div>') + '</div>';
  attachAllImgFallbacks(pg);
}

// rotas
function rota() {
  var h = location.hash.replace(/^#\/?/, ""), home = q("home");
  document.body.classList.toggle("pg", !!h); home.hidden = !!h; pg.hidden = !h; mg.classList.remove("on"); fechaOrd();
  if (!h) centra(); else if (h === "contato") contato(); else if (h === "login") paginaLogin(); else if (h === "cadastro") paginaCadastro(); else if (h === "checkout") checkout(); else if (h === "pagamento") pagamento(); else if (h === "pedido") pedidoPg(); else if (h.indexOf("busca/") === 0) busca(decodeURIComponent(h.slice(6))); else prod(h.indexOf("categoria/") === 0 ? h.slice(10) : "");
  window.scrollTo(0, 0);
}
addEventListener("hashchange", rota);
document.addEventListener("click", function (e) { var a = e.target.closest('a[href="#/"]'); if (a && (location.hash === "" || location.hash === "#/")) window.scrollTo({ top: 0, behavior: "smooth" }); });
rota();