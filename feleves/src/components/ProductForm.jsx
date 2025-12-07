// src/components/ProductForm.jsx
import React, { useState, useEffect } from 'react';
import $ from 'jquery'; // jQuery importálása

// Külső JS-ből származó form ellenőrzés (a React state-en keresztül)
const validateInput = (name, price, stock) => {
    let formErrors = {};
    let isValid = true;

    if (!name.trim()) {
      formErrors.name = 'A terméknév kötelező.';
      isValid = false;
    }

    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      formErrors.price = 'Az árnak pozitív számnak kell lennie.';
      isValid = false;
    } else if (/\D/.test(price.replace('.', ''))) { // Szöveg ellenőrzése szám helyett
      formErrors.price = 'Az ár csak számokat tartalmazhat.';
      isValid = false;
    }

    const parsedStock = parseInt(stock);
    if (isNaN(parsedStock) || parsedStock < 0 || !Number.isInteger(parsedStock)) {
      formErrors.stock = 'A készletnek nem negatív egész számnak kell lennie.';
      isValid = false;
    } else if (/\D/.test(stock)) { // Szöveg ellenőrzése egész szám helyett
        formErrors.stock = 'A készlet csak egész számokat tartalmazhat.';
        isValid = false;
    }
    
    return { formErrors, isValid };
};


function ProductForm({ addProduct }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [errors, setErrors] = useState({});

  // Animáció és CSS tulajdonság változtatása jQuery-vel a mount-kor
  useEffect(() => {
    // 1. Animáció: A form címének lassan beúszó/elhalványító effektusa
    $('#form-title').hide().fadeIn(1200); 

    // 2. Elem CSS tulajdonságának változtatása: Gomb árnyék hozzáadása
    $('#submit-button').css({
        'box-shadow': '0 0 10px rgba(76, 175, 80, 0.5)',
        'border-radius': '8px'
    });

  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { formErrors, isValid } = validateInput(name, price, stock);
    
    if (isValid) {
      addProduct({ 
        id: Date.now(), 
        name: name.trim(), 
        price: parseFloat(price), 
        stock: parseInt(stock) 
      });
      alert('Termék sikeresen felvíve és validálva!');
      // Űrlap ürítése
      setName('');
      setPrice('');
      setStock('');
      setErrors({});
    } else {
      setErrors(formErrors);
      // Animáció: hiba esetén a form keretének villogtatása
      $('.form-container').css('border', '2px solid red').fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100, function() {
          $(this).css('border', 'none');
      });
      alert('Hibás adatok a formban! Kérem ellenőrizze a jelölt mezőket.');
    }
  };

  return (
    <div className="container form-container">
      <h2 id="form-title">➕ Új termék felvitele</h2> {/* Címsor */}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Termék neve:</label>
          <input 
            type="text" 
            id="name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
          {errors.name && <p className="error-message">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="price">Ár (Ft):</label>
          <input 
            type="text"
            id="price" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            placeholder="Pl.: 12500.99"
          />
          {errors.price && <p className="error-message">{errors.price}</p>}
        </div>
        <div>
          <label htmlFor="stock">Készlet (db):</label>
          <input 
            type="text" 
            id="stock" 
            value={stock} 
            onChange={(e) => setStock(e.target.value)} 
            placeholder="Pl.: 50"
          />
          {errors.stock && <p className="error-message">{errors.stock}</p>}
        </div>
        <button type="submit" id="submit-button">Termék felvitele és Ellenőrzés</button>
      </form>
    </div>
  );
}

export default ProductForm;