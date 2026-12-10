import { imgUrl } from '../data/products';

export default function ProductImage({ img, name }) {
  if (img) {
    return <img className="pimg" src={imgUrl(img)} alt={name} loading="lazy" decoding="async" />;
  }
  return (
    <div className="pimg no-photo">
      <span>✦</span>
      <p>{name}</p>
    </div>
  );
}
