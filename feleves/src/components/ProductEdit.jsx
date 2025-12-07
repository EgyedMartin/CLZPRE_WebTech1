import React, { useState } from 'react';
import $ from 'jquery'; 

const validateInput = (name, price, stock) => {
    let formErrors = {};
    let isValid = true;

    if (!name.trim()) {
      formErrors.name = 'A terméknév kötelező.';
      isValid = false;
    }

    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0 || /\D/.test(price.replace('.', ''))) {
      formErrors.price = 'Az árnak pozitív számnak kell lennie és csak számokat tartalmazhat.';
      isValid = false;
    }

    const parsedStock = parseInt(stock);
    if (isNaN(parsedStock) || parsedStock < 0 || !Number.isInteger(parsedStock) || /\D/.test(stock)) {
      formErrors.stock = 'A készletnek nem negatív egész számnak kell lennie.';
      isValid = false;
    }
    
    return { formErrors, isValid };
};

function ProductEdit({ product, onSave, onCancel }) {
  // A termék jelenlegi adatai kerülnek az állapotba
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price.toString());
  const [stock, setStock] = useState(product.stock.toString());
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const { formErrors, isValid } = validateInput(name, price, stock);
    
    if (isValid) {
      // Módosított termék objektum
      const updatedProduct = { 
        id: product.id,
        name: name.trim(), 
        price: parseFloat(price), 
        stock: parseInt(stock) 
      };
      
      onSave(updatedProduct); // Mentés funkció meghívása
      alert(`A termék (ID: ${product.id}) sikeresen módosítva!`);

      // Animáció: a form átmenetileg zöldre vált
      $('#edit-container').css('background-color', '#d4edda').animate({
          'background-color': '#fff'
      }, 1000);
      
    } else {
      setErrors(formErrors);
      alert('Hibás adatok a formban! Kérem ellenőrizze a jelölt mezőket.');
    }
  };

  return (
    <div className="container" id="edit-container">
      <h2>✍️ Termék módosítása (ID: {product.id})</h2> {/* Címsor */}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="edit-name">Termék neve:</label>
          <input 
            type="text" 
            id="edit-name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
          {errors.name && <p className="error-message">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="edit-price">Ár (Ft):</label>
          <input 
            type="text"
            id="edit-price" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
          />
          {errors.price && <p className="error-message">{errors.price}</p>}
        </div>
        <div>
          <label htmlFor="edit-stock">Készlet (db):</label>
          <input 
            type="text" 
            id="edit-stock" 
            value={stock} 
            onChange={(e) => setStock(e.target.value)} 
          />
          {errors.stock && <p className="error-message">{errors.stock}</p>}
        </div>
        <button type="submit" className="edit-button">Változtatások mentése</button>
        <button type="button" onClick={onCancel} style={{ marginLeft: '10px', backgroundColor: '#6c757d' }}>Mégse</button>
      </form>
    </div>
  );
}

export default ProductEdit;