import { useState } from "react";

function App() {

  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [items, setItems] = useState([]);

  function addItem(e) {
    e.preventDefault();

    if (item === "") {
      return;
    }

    const newItem = {
      name: item,
      quantity: quantity,
      purchased: false
    };

    setItems([...items, newItem]);

    setItem("");
    setQuantity(1);
  }

  function deleteItem(index) {
    const newItems = items.filter((item, i) => i !== index);
    setItems(newItems);
  }

  function markPurchased(index) {
    const newItems = [...items];

    newItems[index].purchased = !newItems[index].purchased;

    setItems(newItems);
  }

  return (
    <div>

      <h1>Shopping List</h1>

      <form onSubmit={addItem}>

        <input
          type="text"
          placeholder="Enter item"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />

        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <button type="submit">
          Add Item
        </button>

      </form>

      <hr />

      {items.length === 0 ? (
        <p>No items in shopping list</p>
      ) : (
        <ul>

          {items.map((item, index) => (

            <li key={index}>

              <span
                style={{
                  textDecoration: item.purchased
                    ? "line-through"
                    : "none"
                }}
              >
                {item.name} - Quantity: {item.quantity}
              </span>

              <button onClick={() => markPurchased(index)}>
                {item.purchased ? "Purchased" : "Buy"}
              </button>

              <button onClick={() => deleteItem(index)}>
                Delete
              </button>

            </li>

          ))}

        </ul>
      )}

    </div>
  );
}

export default App;