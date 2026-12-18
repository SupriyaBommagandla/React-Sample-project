import { useState } from "react";
import { createWorkType } from "../../services/workTypeService";

function WorkTypeForm({ onWorkTypeCreated }) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  
const handleSubmit = async (event) => {
  event.preventDefault();

  if (!name.trim()) {
    setError("Worktype name is required");
    setMessage("");
    return;
  }

  try {
    setLoading(true);
    setError("");
    setMessage("");

    await createWorkType({ name: name.trim() });

    setName("");
    setMessage("Worktype created successfully");
    onWorkTypeCreated();
  } catch (error) {
    console.error("Error creating worktype:", error);
    setMessage("");
    setError("Failed to create worktype");
  } finally {
    setLoading(false);
  }
};


  return (
    <div>
      <h2>Create worktype</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="workTypeName">Worktype Name: </label>

        <input
          id="workTypeName"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter worktype name"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Create Worktype"}
        </button>
      </form>

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

export default WorkTypeForm;