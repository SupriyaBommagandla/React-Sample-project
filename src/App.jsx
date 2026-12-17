import { useState } from "react";
import WorkForm from "./components/work/WorkForm";
import WorkList from "./components/work/WorkList";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleWorkCreated = () => {
    setRefreshKey((previous) => previous + 1);
  };

  return (
    <div>
      <h1>Work Management</h1>

      <WorkForm onWorkCreated={handleWorkCreated} />

      <WorkList refreshKey={refreshKey} />
    </div>
  );
}

export default App;