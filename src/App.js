import logo from "./logo.svg";
import "./App.css";
import Header from "./Header/Header";

function App() {
  return (
    <div className="product_container">
      <Header
        title="Mandela"
        photo="./image/image5.jpg"
        caption="Tiny Cabin in the mountains"
        count="15"
      />
      <Header
        title="Spain"
        photo="./image/image6.jpg"
        caption="Dragonfly Tiny Cabin"
        count="15"
      />
      <Header
        title="Iran"
        photo="./image/image7.jpg"
        caption="The Stuga"
        count="9"
      />
    </div>
  );
}

export default App;
