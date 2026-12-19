// Mostra a foto (src) se existir; senão, o emoji (img).
export default function Picture({ item, className }) {
  if (item.src) {
    return <img className={className} src={item.src} alt="" />;
  }
  return (
    <span className={className} aria-hidden="true">
      {item.img}
    </span>
  );
}
