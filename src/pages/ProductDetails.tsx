import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import axios from 'axios';
import { type IProduct } from '../types/product';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './ProductDetails.scss';

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    axios.get(`https://dummyjson.com/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <div>Загрузка...</div>;

  return (
    <div className="product-details">
      <Link to="/" className="back-button">
        Назад к списку
      </Link>
      <h1>{product.title}</h1>
      
      <Swiper navigation pagination={{ clickable: true }} modules={[Navigation, Pagination]}>
        {product.images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={product.title} />
          </SwiperSlide>
        ))}
      </Swiper>

      <p>{product.description}</p>
      <p>Цена: ${product.price}</p>
      <p>В наличии: {product.stock}</p>
    </div>
  );
};

export default ProductDetails;