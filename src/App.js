import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import DataGrid from "./components/DataGrid";
import { sampleData } from "./data/SampleData";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      <SummaryCards data={sampleData} />
      <DataGrid data={sampleData} />
    </div>
  );
}

export default App;