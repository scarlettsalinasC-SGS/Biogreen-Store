import React, { useMemo, useState } from "react";

const productsData = [
  { id: 1, name: "Limpiador Multiuso Ecológico", price: 5990 },
  { id: 2, name: "Desengrasante Natural", price: 6990 },
  { id: 3, name: "Lavalozas Biodegradable", price: 4990 },
  { id: 4, name: "Limpiavidrios Sin Amoniaco", price: 5490 }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [openCheckout, setOpenCheckout] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart]
  );

  const whatsappLink = useMemo(() => {
    const msg = encodeURIComponent(
      `Hola, quiero comprar estos productos Biogreen:\n` +
        cart.map((c) => `- ${c.name} $${c.price}`).join("\n") +
        `\nTotal: $${total}`
    );
    return `https://wa.me/56928153439?text=${msg}`;
  }, [cart, total]);

  return (
    <div>
      <header style={{ background: "#16a34a", color: "white", padding: 20 }}>
        <h1>Biogreen Tienda Oficial</h1>
        <p>Administración y Marketing Digital – La Serena, Chile</p>

        <button
          onClick={() => setOpenCheckout(true)}
          style={{
            background: "white",
            color: "#16a34a",
            padding: "10px 15px",
            borderRadius: 10,
            border: "none",
            fontWeight: "bold"
          }}
        >
          🛒 Ver carrito ({cart.length})
        </button>
      </header>

      <main style={{ padding: 20 }}>
        {productsData.map((p) => (
          <div key={p.id} style={{ marginBottom: 15, background: "#fff", padding: 10, borderRadius: 10 }}>
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={() => addToCart(p)}>Agregar</button>
          </div>
        ))}
      </main>

      {openCheckout && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ background: "white", padding: 20, borderRadius: 10, width: 300 }}>
            <h2>Carrito</h2>

            {cart.map((item, i) => (
              <div key={i}>
                {item.name} - ${item.price}
                <button onClick={() => removeFromCart(i)}>❌</button>
              </div>
            ))}

            <h3>Total: ${total}</h3>

            <a href={whatsappLink} target="_blank">Pagar por WhatsApp</a>

            <button onClick={() => setOpenCheckout(false)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}
