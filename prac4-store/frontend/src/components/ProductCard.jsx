function ProductCard({ product }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      background: 'white',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}>
      {product.image && (
        <img 
          src={product.image} 
          alt={product.name}
          style={{ width: '100%', height: '220px', objectFit: 'cover' }}
        />
      )}
      
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ margin: '0 0 8px', fontSize: '1.3rem' }}>{product.name}</h3>
        
        <div style={{ color: '#666', fontSize: '0.95rem', marginBottom: '8px' }}>
          Категория: {product.category}
        </div>
        
        <p style={{ margin: '0 0 12px', color: '#444', lineHeight: '1.5', flex: 1 }}>
          {product.description}
        </p>
        
        <div style={{ marginTop: 'auto' }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#e63946', marginBottom: '8px' }}>
            {product.price.toLocaleString('ru-RU')} ₽
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
            <span>На складе: {product.stock} шт.</span>
            <span>Рейтинг: ★ {product.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;