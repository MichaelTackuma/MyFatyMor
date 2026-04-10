// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array con tiempos sincronizados desde el archivo LRC
var lyricsData = [
  { text: "이 모든 건 우연이 아냐", time: 3.01 },
  { text: "그냥 그냥 나의 느낌으로", time: 6.44 },
  { text: "온 세상이 어제완 달라", time: 10.58 },
  { text: "그냥 그냥 너의 기쁨으로", time: 14.00 },
  { text: "니가 날 불렀을 때", time: 17.98 },
  { text: "나는 너의 꽃으로", time: 19.89 },
  { text: "기다렸던 것처럼", time: 21.65 },
  { text: "우린 시리도록 피어", time: 23.54 },
  { text: "어쩌면 우주의 섭리", time: 25.29 },
  { text: "그냥 그랬던 거야", time: 27.34 },
  { text: "You know, I know", time: 29.01 },
  { text: "너는 나 나는 너", time: 30.79 },
  { text: "설레는 만큼 많이 두려워", time: 32.65 },
  { text: "운명이 우릴 자꾸 질투해서", time: 36.12 },
  { text: "너만큼 나도 많이 무서워", time: 39.72 },
  { text: "When you see me", time: 42.84 },
  { text: "When you touch me", time: 44.78 },
  { text: "우주가 우릴 위해 움직였어", time: 46.94 },
  { text: "조금의 어긋남조차 없었어", time: 50.68 },
  { text: "너와 내 행복은 예정됐던 걸", time: 54.44 },
  { text: "'Cause you love me", time: 57.84 },
  { text: "And I love you", time: 59.19 },

  { text: "이 모든 건 우연이 아냐", time: 60.79 },
  { text: "그냥 그냥 나의 느낌으로", time: 61.05 },
  { text: "온 세상이 어제완 달라", time: 61.34 },
  { text: "그냥 그냥 너의 기쁨으로", time: 61.61 },
  { text: "니가 날 불렀을 때", time: 61.83 },
  { text: "나는 너의 꽃으로", time: 62.16 },
  { text: "기다렸던 것처럼", time: 62.45 },
  { text: "우린 시리도록 피어", time: 62.65 },
  { text: "어쩌면 우주의 섭리", time: 62.90 },
  { text: "그냥 그랬던 거야", time: 63.26 },
  { text: "You know I know", time: 63.50 },
  { text: "너는 나 나는 너", time: 63.99 },
  { text: "설레는 만큼 많이 두려워", time: 64.27 },
  { text: "운명이 우릴 자꾸 질투해서", time: 64.58 },
  { text: "너만큼 나도 많이 무서워", time: 64.87 },
  { text: "When you see me", time: 65.12 },
  { text: "When you touch me", time: 65.42 },
  { text: "우주가 우릴 위해 움직였어", time: 65.77 },
  { text: "조금의 어긋남조차 없었어", time: 66.06 },
  { text: "너와 내 행복은 예정됐던 걸", time: 66.34 },
  { text: "'Cus you love me", time: 66.77 },
  { text: "And I love you", time: 66.91 },

  { text: "넌 내 푸른 곰팡이", time: 67.26 },
  { text: "날 구원해 준", time: 67.78 },
  { text: "나의 천사", time: 68.86 },
  { text: "나의 세상", time: 71.65 },
  { text: "난 네 삼색 고양이", time: 75.13 },
  { text: "널 만나러 온", time: 80.45 },
  { text: "Love me now", time: 82.70 },
  { text: "Touch me now", time: 86.58 },
  { text: "Just let me love you", time: 90.24 },
  { text: "(Let me love, let me love you)", time: 95.59 },
  { text: "Just let me love you", time: 97.83 },
  { text: "(Let me love, let me love you)", time: 102.98 },
  { text: "우주가 처음 생겨났을 때부터", time: 105.51 },
  { text: "모든 건 정해진 거였어", time: 109.56 },
  { text: "Just let me love you", time: 112.65 },
  { text: "(Let me love, let me love you)", time: 118.16 },

  { text: "넌 내 푸른 곰팡이", time: 134.72 },
  { text: "날 구원해 준", time: 139.76 },
  { text: "나의 천사", time: 142.23 },
  { text: "나의 세상", time: 145.82 },
  { text: "난 네 삼색 고양이", time: 149.54 },
  { text: "널 만나러 온", time: 155.10 },
  { text: "Love me now", time: 157.00 },
  { text: "Touch me now", time: 160.51 },
  { text: "Just let me love you", time: 164.52 },
  { text: "(Let me love, let me love you)", time: 169.63 },
  { text: "Just let me love you", time: 172.19 },
  { text: "(Let me love, let me love you)", time: 176.78 },
  { text: "우주가 처음 생겨났을 때부터", time: 179.47 },
  { text: "모든 건 정해진 거였어", time: 183.35 },
  { text: "Just let me love you", time: 186.50 },
  { text: "(Let me love, let me love you)", time: 191.43 },

  { text: "이젠 곁에 와줘", time: 194.14 },
  { text: "우리가 되어줘", time: 195.86 },
  { text: "I don't wanna let go, no (no)", time: 197.69 },
  { text: "그냥 맡기면 되는 거야", time: 201.88 },
  { text: "말 안 해도 느껴지잖아", time: 205.20 },
  { text: "별들은 떠 있고", time: 208.49 },
  { text: "우린 날고 있어", time: 210.46 },
  { text: "절대 꿈은 아냐", time: 213.34 },  // corregido: era 212.34
  { text: "떨지 말고 내 손을 잡아", time: 216.29 },
  { text: "이제 우리가 되는 거야", time: 220.09 },
  { text: "Let me love you", time: 222.63 },

  { text: "Just let me love you", time: 227.50 },
  { text: "(Let me love, let me love you)", time: 232.16 },
  { text: "Just let me love you", time: 234.69 },
  { text: "(Let me love, let me love you)", time: 239.37 },
  { text: "우주가 처음 생겨났을 때부터", time: 242.39 },
  { text: "모든 건 정해진 거였어", time: 246.14 },
  { text: "Just let me love you", time: 249.40 },
  { text: "(Let me love, let me love you)", time: 254.01 },
  { text: "Let me love, let me love you", time: 261.59 },
  { text: "Let me love, let me love you", time: 268.81 }
];

// Calcular duración dinámica entre líneas
function getLineDuration(index) {
  if (index < lyricsData.length - 1) {
    var gap = lyricsData[index + 1].time - lyricsData[index].time;
    // Si el gap es muy pequeño (sección rápida), mostrar brevemente
    // Si el gap es grande, limitar a máximo 6 segundos visibles
    return Math.min(gap, 6);
  }
  return 5; // Última línea
}

function updateLyrics() {
  var time = audio.currentTime;
  var currentIndex = -1;

  for (var i = 0; i < lyricsData.length; i++) {
    var duration = getLineDuration(i);
    if (time >= lyricsData[i].time && time < lyricsData[i].time + duration) {
      currentIndex = i;
      break;
    }
  }

  if (currentIndex !== -1) {
    var line = lyricsData[currentIndex];
    var fadeInDuration = 0.25;
    var opacity = Math.min(1, (time - line.time) / fadeInDuration);

    lyrics.style.opacity = opacity;
    lyrics.innerHTML = line.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 50);

// Ocultar título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  if (titulo) {
    titulo.style.animation = "fadeOut 3s ease-in-out forwards";
    setTimeout(function () {
      titulo.style.display = "none";
    }, 3000);
  }
}

setTimeout(ocultarTitulo, 216000);