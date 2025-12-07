import React, { useState, useEffect, useCallback } from 'react';
import Menu from './components/Menu';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import ProductEdit from './components/ProductEdit'; 
import './App.css';
import './styles/styles.css';

const initialProductData = [
  { id: 1001, name: 'Prémium Laptop', price: 325000.00, stock: 15 },
  { id: 1002, name: 'Optikai Egér', price: 4990.00, stock: 120 },
  { id: 1003, name: '4K Monitor', price: 98000.50, stock: 40 },
];

const fetchProductsFromJSON = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initialProductData);
    }, 500); 
  });
};

const fetchAjaxContent = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('<div style="text-align: center; margin: 10px 0; padding: 10px; border: 1px dashed #4CAF50;"><i>Figyelem: Ez a dinamikus tartalom AJAX technológiával lett betöltve a főlap betöltése után!</i></div>');
    }, 800);
  });
};

function App() {
  const [products, setProducts] = useState([]);
  const [activePage, setActivePage] = useState('list');
  const [ajaxContent, setAjaxContent] = useState('');

  const [editingProduct, setEditingProduct] = useState(null); 

  useEffect(() => {
    fetchProductsFromJSON().then((data) => {
      setProducts(data);
    });
    fetchAjaxContent().then((html) => {
      setAjaxContent(html);
    });
  }, []);

  const addProduct = useCallback((newProduct) => {
    setProducts((prevProducts) => [...prevProducts, newProduct]);
    setActivePage('list');
  }, []);


  const handleEditStart = useCallback((id) => {
    const productToEdit = products.find(p => p.id === id);
    if (productToEdit) {
      setEditingProduct(productToEdit); 
      setActivePage('edit'); 
    }
  }, [products]);

  const handleModification = useCallback((updatedProduct) => {
    setProducts(prevProducts => 
      prevProducts.map(p => 
        p.id === updatedProduct.id ? updatedProduct : p
      )
    );
    setEditingProduct(null);
    setActivePage('list'); 
  }, []);


  const handleDeletion = useCallback((id) => {
    if (window.confirm(`Biztosan törölni szeretnéd a(z) ${id} azonosítójú terméket?`)) {
        setProducts(prevProducts => prevProducts.filter(p => p.id !== id));
        alert('Termék sikeresen törölve.');
    }
  }, []);

    const handleCancelEdit = useCallback(() => {
      setEditingProduct(null);
      setActivePage('list');
  }, []);

  const ProductImage = () => (
    <div style={{textAlign: 'center', margin: '20px 0'}}>
        <img 
          src="/product_icon.png"
          alt="Termék Ikon" 
          style={{ maxWidth: '80px', height: 'auto' }}
        />
    </div>
  );
  
  const renderContent = () => {
    if (activePage === 'list') {
      return (
        <ProductList 
          products={products} 
          onEditStart={handleEditStart} 
          onDelete={handleDeletion} 
        />
      );
    } 
    if (activePage === 'add') {
      return <ProductForm addProduct={addProduct} />;
    }

    if (activePage === 'edit' && editingProduct) {
        return (
            <ProductEdit
                product={editingProduct}
                onSave={handleModification}
                onCancel={handleCancelEdit}
            />
        );
    }
    return null;
  };

  return (
    <div>
      <ProductImage />
      <h1>📦 Termék Nyilvántartó Rendszer</h1>
      <Menu setActivePage={setActivePage} />
      <div dangerouslySetInnerHTML={{ __html: ajaxContent }} />
      <hr />
      {renderContent()} {/* Dinamikus tartalom megjelenítése */}
    </div>
  );
}

export default App;