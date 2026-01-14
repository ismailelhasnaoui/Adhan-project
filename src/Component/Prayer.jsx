export default function Prayer({ name, time }) {
  return (
    <div className="Prayer">
      <p className="Prayer_name">{name} </p>
      <p className="Prayer_time">{time} </p>
    </div>
  );
}
