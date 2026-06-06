import { Link } from 'react-router-dom';
import { type IProduct } from '../../types/product';
import './ProductCard.scss';

interface Props {
  product: IProduct;
}



export const ProductCard = ({ product }: Props) => {
  const discountedPrice = (product.price - (product.price * product.discountPercentage) / 100).toFixed(2);

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <div className="product-info">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="price-box">
          <span className="old-price">${product.price}</span>
          <span className="new-price">${discountedPrice}</span>
        </div>
        <p className="stock">В наличии: {product.stock}</p>
        <Link to={`/product/${product.id}`} className="view-btn">Подробнее</Link>
      </div>
    </div>
  );
};
export default ProductCard;