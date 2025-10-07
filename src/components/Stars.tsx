import Star from "./Star";

interface StarsProps {
  count?: number; // по умолчанию 0
}

export default function Stars({ count = 0 }: StarsProps) {
  // если невалидное число — ничего не рендерим
  if (!Number.isInteger(count) || count < 1 || count > 5) {
    return null;
  }

  return (
    <ul className="card-body-stars u-clearfix">
      {Array.from({ length: count }, (_, index) => (
        <Star key={index} />
      ))}
    </ul>
  );
}
