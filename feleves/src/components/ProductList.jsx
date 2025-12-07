import React from 'react';

function ProductList({ products, onEditStart, onDelete }) { 
  if (products.length === 0) {
    return <p className="container">Jelenleg nincsenek termékek a nyilvántartásban.</p>;
  }

  return (
    <div className="container">
      <h2>Termékek listája</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Terméknév</th>
            <th>Ár (Ft)</th>
            <th>Készlet (db)</th>
            <th>Műveletek</th> {/* ÚJ OSZLOP */}
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.price.toLocaleString('hu-HU')}</td>
              <td>{product.stock.toLocaleString('hu-HU')}</td>
              <td className="action-buttons">
                {/* Szerkesztés gomb */}
                <button 
                  className="edit-button" 
                  onClick={() => onEditStart(product.id)}
                >
                  Szerkesztés
                </button>
                {/* Törlés gomb */}
                <button 
                  className="delete-button" 
                  onClick={() => onDelete(product.id)}
                >
                  Törlés
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;