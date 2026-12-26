// The first matching phrase wins, even when a result contains several commands.
const voiceCommands = [
  {
    phrase: 'increase font size',
    run: () => {
      document.body.style.fontSize = 'larger';
    },
  },
  {
    phrase: 'reset font size',
    run: () => {
      document.body.style.fontSize = '';
    },
  },
];

export function runVoiceCommand(transcript: string) {
  const normalized = transcript.trim().toLowerCase();
  voiceCommands.find(({ phrase }) => normalized.includes(phrase))?.run();
}
