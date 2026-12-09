import React, { useState, useEffect } from "react";
import { FaBitcoin, FaSignOutAlt, FaTrash } from "react-icons/fa";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function Dashboard() {
  const [coinName, setCoinName] = useState("Bitcoin");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [coins, setCoins] = useState([]);
  const [coinPrices, setCoinPrices] = useState({});

  const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

  useEffect(() => {
    fetchPrices();

    const savedCoins = JSON.parse(localStorage.getItem("coins")) || [];
    setCoins(savedCoins);
  }, []);

  useEffect(() => {
    if (coinPrices[coinName]) {
      setBuyPrice(coinPrices[coinName]);
    }
  }, [coinName, coinPrices]);

  const fetchPrices = () => {
    fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,ripple,dogecoin,solana&vs_currencies=inr"
    )
      .then((res) => res.json())
      .then((data) => {
        setCoinPrices({
          Bitcoin: data.bitcoin.inr,
          Ethereum: data.ethereum.inr,
          XRP: data.ripple.inr,
          Dogecoin: data.dogecoin.inr,
          Solana: data.solana.inr
        });
      });
  };

  const addCoin = () => {
    if (!quantity) {
      alert("Enter quantity");
      return;
    }

    const newCoin = {
      coinName,
      quantity: Number(quantity),
      buyPrice: Number(buyPrice)
    };

    const updatedCoins = [...coins, newCoin];
    setCoins(updatedCoins);
    localStorage.setItem("coins", JSON.stringify(updatedCoins));

    setQuantity("");
  };

  const deleteCoin = (index) => {
    const updatedCoins = coins.filter((_, i) => i !== index);
    setCoins(updatedCoins);
    localStorage.setItem("coins", JSON.stringify(updatedCoins));
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const totalInvestment = coins.reduce(
    (sum, coin) => sum + coin.quantity * coin.buyPrice,
    0
  );

  const currentValue = coins.reduce(
    (sum, coin) =>
      sum + coin.quantity * (coinPrices[coin.coinName] || 0),
    0
  );

  const profitLoss = currentValue - totalInvestment;

  const chartData = coins.map((coin) => ({
    name: coin.coinName,
    value: coin.quantity * (coinPrices[coin.coinName] || 0)
  }));

  const predictedPrice = coinPrices[coinName]
    ? Math.round(coinPrices[coinName] * 1.05)
    : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #000428, #004e92)",
        padding: "40px",
        color: "white"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px"
        }}
      >
        <h1 style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <FaBitcoin />
          Crypto Portfolio
        </h1>

        <button
          onClick={logout}
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>

      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div style={cardStyle}>
          <h3>Total Investment</h3>
          <h2>₹{totalInvestment.toLocaleString()}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Current Value</h3>
          <h2>₹{currentValue.toLocaleString()}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Profit / Loss</h3>
          <h2 style={{ color: profitLoss >= 0 ? "lightgreen" : "red" }}>
            ₹{profitLoss.toLocaleString()}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>Predicted Price</h3>
          <h2>₹{predictedPrice.toLocaleString()}</h2>
        </div>
      </div>

      <div style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>
        <select
          value={coinName}
          onChange={(e) => setCoinName(e.target.value)}
          style={inputStyle}
        >
          <option>Bitcoin</option>
          <option>Ethereum</option>
          <option>XRP</option>
          <option>Dogecoin</option>
          <option>Solana</option>
        </select>

        <input
          value={buyPrice}
          readOnly
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={inputStyle}
        />

        <button onClick={addCoin} style={buttonStyle}>
          Add Coin
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#1e293b",
          marginBottom: "40px"
        }}
      >
        <thead>
          <tr>
            <th style={thStyle}>Coin</th>
            <th>Quantity</th>
            <th>Buy Price</th>
            <th>Current Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {coins.map((coin, index) => (
            <tr key={index}>
              <td style={tdStyle}>{coin.coinName}</td>
              <td>{coin.quantity}</td>
              <td>₹{coin.buyPrice.toLocaleString()}</td>
              <td>₹{(coinPrices[coin.coinName] || 0).toLocaleString()}</td>
              <td>
                <button onClick={() => deleteCoin(index)} style={deleteStyle}>
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          display: "flex",
          justifyContent: "center"
        }}
      >
        <PieChart width={500} height={350}>
          <Pie data={chartData} cx="50%" cy="50%" outerRadius={120} dataKey="value" label>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  flex: 1
};

const inputStyle = {
  padding: "15px",
  borderRadius: "10px",
  border: "none",
  width: "200px"
};

const buttonStyle = {
  background: "#22c55e",
  color: "white",
  border: "none",
  padding: "15px 20px",
  borderRadius: "10px",
  cursor: "pointer"
};

const deleteStyle = {
  background: "red",
  border: "none",
  color: "white",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer"
};

const thStyle = {
  padding: "15px"
};

const tdStyle = {
  padding: "15px"
};

export default Dashboard;