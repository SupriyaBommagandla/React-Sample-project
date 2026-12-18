import { useState } from "react";
import WorkTypeForm from "./components/work/WorkTypeForm";
import WorkTypeList from "./components/work/WorkTypeList";
 
function App() {
  const [refreshKey, setRefreshKey] = useState(0);
 
  const handleWorkTypeCreated = () => {
    setRefreshKey((previous) => previous + 1);
  };
 
  return (
    <div>
      <h1>Work Management</h1>
 
      <WorkTypeForm onWorkTypeCreated={handleWorkTypeCreated} />
 
      <WorkTypeList refreshKey={refreshKey} />
    </div>
  );
}
 
export default App;
 