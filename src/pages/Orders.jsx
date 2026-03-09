import { useEffect, useState } from "react";
import "./Orders.css";
import {
  IoAddCircleOutline,
  IoPencil,
  IoTrashBin
} from "react-icons/io5";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [client, setClient] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [adress, setAdress] = useState("");
  const [cost, setCost] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const getOrders = async () => {
    const response = await fetch("http://localhost:3001/orders");
    const data = await response.json();
    setOrders(data);
  };

  useEffect(() => {
    const fetchOrders = async () => {
      const response = await fetch("http://localhost:3001/orders");
      const data = await response.json();
      setOrders(data);
    };
    fetchOrders();
  }, []); // ✅ getOrders() se sigue usando en handleSubmit y deleteOrders sin problema

  // ✅ FIX 1: Ahora sí hace el fetch POST o PUT al servidor
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:3001/orders/${editingId}`
      : "http://localhost:3001/orders";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        Client: client,
        DeliveryDate: deliveryDate,
        Adress: adress,
        Cost: cost,
        Description: description,
      }),
    });

    setEditingId(null);
    setClient("");
    setDeliveryDate("");
    setAdress("");
    setCost("");
    setDescription("");

    getOrders();
  };

  // ✅ FIX 2: deleteOrders esperaba el fetch antes de recargar
  const deleteOrders = async (id) => {
    await fetch(`http://localhost:3001/orders/${id}`, {
      method: "DELETE",
    });
    getOrders();
  };

  const editOrder = (order) => {
    setEditingId(order.OrderId);  // ✅ FIX 3: usa OrderId (PK de tu tabla)
    setClient(order.Client);
    setDeliveryDate(order.DeliveryDate);
    setAdress(order.Adress);
    setCost(order.Cost);
    setDescription(order.Description);
  };

  return (
    <div className="orders-container">
      <main className="main-content">
        <header className="topbar">
          <h1>Gestión de Pedidos</h1>
        </header>

        <form className="orders-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Cliente"
            value={client}
            onChange={(e) => setClient(e.target.value)}
          />

          <input
            placeholder="Entrega"
            type="text"
            value={deliveryDate}
            onChange={(e) => setDeliveryDate(e.target.value)}
          />

          <input
            placeholder="Dirección"
            type="text"
            value={adress}
            onChange={(e) => setAdress(e.target.value)}
          />

          <input
            placeholder="Costo"
            type="text"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />

          <input
            placeholder="Descripción"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit">
            {editingId ? "Actualizar" : "Agregar"}
            <IoAddCircleOutline />
          </button>
        </form>

        <table className="orders-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Entrega</th>
              <th>Dirección</th>
              <th>Costo</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.OrderId}>  
                <td>{order.Client}</td>
                <td>{order.DeliveryDate}</td>
                <td>{order.Adress}</td>
                <td>${order.Cost}</td>
                <td>{order.Description}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => editOrder(order)}>
                    Editar <IoPencil />
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteOrders(order.OrderId)}>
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

export default Orders;
