import { useEffect, useState } from "react";

function Dashboard() {
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:9098/api/portfolio/all", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => setPortfolio(data));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Crypto Portfolio</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Coin</th>
            <th>Quantity</th>
            <th>Buy Price</th>
          </tr>
        </thead>

        <tbody>
          {portfolio.map((coin) => (
            <tr key={coin.id}>
              <td>{coin.coinName}</td>
              <td>{coin.quantity}</td>
              <td>{coin.buyPrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;