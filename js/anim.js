// Sincronizar las letras con la canción
var audio = document.getElementById("backgroundAudio");
var lyrics = document.querySelector("#lyrics");
var playButton = document.getElementById("playButton");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "At the time", time: 15 },
  { text: "The whisper of birds", time: 18 },
  { text: "Lonely before the sun cried", time: 27 },
  { text: "Fell from the sky", time: 32 },
  { text: "Like water drops", time: 33 },
  { text: "Where I'm now? I don't know why", time: 41 },
  { text: "Nice butterflies in my hands", time: 47 },
  { text: "Too much light for twilight", time: 54 },
  { text: "In the mood for the flowers love", time: 59 },
  { text: "That vision", time: 67 },
  { text: "Really strong, blew my mind", time: 72 },
  { text: "Silence Let me see what it was", time: 78 },
  { text: "I only want to live in clouds", time: 83 },
  { text: "Where I'm now? I don't know why", time: 91 },
  { text: "Nice butterflies in my hands", time: 97 },
  { text: "Too much light for twilight", time: 104 },
  { text: "In the mood for the flowers love", time: 108 },
];

// Función para reproducir audio
function playAudio() {
  audio.play().then(() => {
    playButton.classList.add('playing');
    playButton.innerHTML = '<span class="btn-icon">🎵</span><span class="btn-text">Sonando...</span>';
    // Iniciar la animación de las letras
    setInterval(updateLyrics, 1000);
  }).catch(error => {
    console.log('Error reproduciendo audio:', error);
    playButton.innerHTML = '<span class="btn-icon">❌</span><span class="btn-text">Error</span>';
  });
}

// Animar las letras
function updateLyrics() {
  if (audio.paused) return;
  
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    var fadeInDuration = 0.1;
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

// Event listener para el botón de reproducción
playButton.addEventListener('click', playAudio);

// Inicializar el intervalo de las letras (se activará cuando se reproduzca el audio)
setInterval(updateLyrics, 1000);