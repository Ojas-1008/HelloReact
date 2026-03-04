import Header from "../components/Header";
import HelloMessage from "../components/HelloMessage";
import Footer from "../components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      <HelloMessage />
      <Footer />
    </div>
  );
}

export default App;