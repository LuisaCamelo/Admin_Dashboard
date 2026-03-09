import { useEffect, useState } from "react";
import "./Products.css";
import {
  IoPersonAddSharp,
  IoPencil,
  IoTrashBin
} from "react-icons/io5";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [image, setImage] = useState(null);

  const getProducts = async () => {
    const response = await fetch("http://localhost:3001/products");
    const data = await response.json();
    setProducts(data);
  };

  useEffect(() => {
  const fetchProducts = async () => {
    const response = await fetch("http://localhost:3001/products");
    const data = await response.json();
    setProducts(data);
  };

  fetchProducts();
}, []);

 const handleSubmit = async (e) => {
  e.preventDefault();

  const method = editingId ? "PUT" : "POST";
  const url = editingId
    ? `http://localhost:3001/products/${editingId}`
    : "http://localhost:3001/products";

  const formData = new FormData();
  formData.append("Name", name);
  formData.append("Price", price);
  formData.append("Stock", stock);

  if (image) {
    formData.append("image", image);
  }

  const response = await fetch(url, {
    method,
    body: formData,
  });

  const data = await response.text();
  console.log("RESPUESTA:", data);

  setEditingId(null);
  setName("");
  setPrice("");
  setStock("");
  setImage(null);

  getProducts();
};


  const deleteProduct = async (id) => {
    await fetch(`http://localhost:3001/products/${id}`, {
      method: "DELETE",
    });
    getProducts();
  };

  const editProduct = (product) => {
    setEditingId(product.Id);
    setName(product.Name);
    setPrice(product.Price);
    setStock(product.Stock);
  };

 

  return (
    <div className="products-container">
        <main className="main-content">
            <header className="topbar">
                <h1>Gestión de Productos</h1>
            </header>

            <form className="products-form" onSubmit={handleSubmit}>
                <input
                type="text"
                placeholder="Nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                />

                <input
                placeholder="Precio"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                />

                <input
                placeholder="Stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                />

                <input 
                  type="file"
                  onChange={(e) => setImage(e.target.files[0])}
                />

                <button type="submit">
                {editingId ? "Actualizar" : "Agregar"}
                <IoPersonAddSharp />
                </button>
            </form>

            <table className="products-table">
                <thead>
                <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Acciones</th>
                </tr>
                </thead>

                <tbody>
                {products.map((product) => (
                    <tr key={product.Id}>
                    <td>
                      {product.ImageUrl && (
                        <img 
                          src={`http://localhost:3001${product.ImageUrl}`} 
                          alt={product.Name}
                          className="product-img"
                        />
                      )}
                    </td>  
                    <td>{product.Name}</td>
                    <td>${product.Price}</td>
                    <td>{product.Stock}</td>
                    
                    <td>
                        <button
                         className="edit-btn"
                         onClick={() => editProduct(product)}>
                            Editar <IoPencil />
                        </button>
                        <button 
                         className="delete-btn"
                         onClick={() => deleteProduct(product.Id)}>
                            Eliminar <IoTrashBin />
                        </button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            
      </main>
    </div>
  );
}

export default Products;