import { useState } from "react";
import { createWork } from "../../services/workService";

function WorkForm({ onWorkCreated }) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Work name is required");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      await createWork({ name: name.trim() });

      setName("");
      setMessage("Work created successfully");
      onWorkCreated();
    } catch (error) {
      console.error("Error creating work:", error);
      setError("Failed to create work");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Create Work</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="workName">Work Name: </label>

        <input
          id="workName"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter work name"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Create Work"}
        </button>
      </form>

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

export default WorkForm;