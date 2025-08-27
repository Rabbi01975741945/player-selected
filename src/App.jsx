import { useState } from "react"
import Banner from "./components/Banner"
import Nav from "./components/Nav"
import Players from "./components/Players"

function App() {
 const [balance, setBalance] = useState(0);
 const handleMoney = () => {
  setBalance(balance + 50000);
 }

  return (
    <div className="max-w-11/12 mx-auto">
      <Nav balance={balance}></Nav>
      <Banner handleMoney={handleMoney}></Banner>
      <Players balance={balance} setBalance={setBalance}></Players>
    </div>
  )
}

export default App
