interface VolumeMeterProps {
  volume: number;
}

export function VolumeMeter({ volume }: VolumeMeterProps) {
  return (
    <>
      <div className="meter">
        <div className="meter-fill" style={{ width: `${volume}%` }} />
      </div>
      <div className="score">Voice Level: {volume}%</div>
    </>
  );
}
