interface StartScreamButtonProps {
  isListening: boolean;
  onStart: () => void;
}

export function StartScreamButton({ isListening, onStart }: StartScreamButtonProps) {
  return (
    <button
      type="button"
      className="btn"
      onClick={onStart}
      disabled={isListening}
    >
      {isListening ? 'Listening...' : 'Start Screaming'}
    </button>
  );
}
