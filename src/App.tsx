import { BrowserRouter as Router } from "react-router-dom";
import "./App.css";
import InvoiceRoutes from "./routes/InvoiceRoutes";

function App() {
  return (
    <>
      <Router>
        <InvoiceRoutes />
      </Router>
    </>
  );
}

export default App;
