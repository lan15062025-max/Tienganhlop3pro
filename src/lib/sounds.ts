export const sounds = {
  correct: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c352c85c7d.mp3',
  incorrect: 'https://cdn.pixabay.com/audio/2022/03/10/audio_5e66d490ef.mp3',
  win: 'https://cdn.pixabay.com/audio/2021/08/04/audio_bb630d7a4f.mp3'
};

export const playSound = (type: keyof typeof sounds) => {
  const audio = new Audio(sounds[type]);
  audio.volume = 0.5;
  audio.play().catch(err => console.error('Error playing sound:', err));
};
