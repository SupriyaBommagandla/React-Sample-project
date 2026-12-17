import { useEffect, useState } from "react";
import { getAllWorks, updateWork, deleteWork } from "../../services/workService";

function WorkList({ refreshKey }) {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editedName, setEditedName] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadWorks() {
      try {
        const response = await getAllWorks();

        if (!cancelled) {
          setWorks(response.data);
          setError("");
        }
      } catch (error) {
        console.error("Error fetching works:", error);

        if (!cancelled) {
          setError("Unable to load work records.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadWorks();

    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const fetchWorks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllWorks();
      setWorks(response.data);
    } catch (error) {
      console.error("Error fetching works:", error);
      setError("Unable to load work records.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (work) => {
    setEditingId(work.id);
    setEditedName(work.name);
    setError("");
  };

  const handleUpdate = async (work) => {
    if (!editedName.trim()) {
      setError("Work name is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateWork({
        ...work,
        name: editedName.trim(),
      });

      setEditingId(null);
      await fetchWorks();
    } catch (error) {
      console.error("Error updating work:", error);
      setError("Failed to update work.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditedName("");
    setError("");
  };

  const handleDelete = async (work) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${work.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(work.id);
      setError("");

      await deleteWork(work.id);

      if (editingId === work.id) {
        setEditingId(null);
        setEditedName("");
      }

      await fetchWorks();
    } catch (error) {
      console.error("Error deleting work:", error);
      setError("Failed to delete work.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading && works.length === 0) {
    return <p>Loading works...</p>;
  }

  return (
    <div>
      <h2>Work List</h2>

      {error && <p role="alert">{error}</p>}

      {works.length === 0 ? (
        <p>No work records found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Work Name</th>
              <th>Inserted On</th>
              <th>Updated On</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {works.map((work) => (
              <tr key={work.id}>
                <td>{work.id}</td>

                <td>
                  {editingId === work.id ? (
                    <input
                      type="text"
                      value={editedName}
                      onChange={(event) =>
                        setEditedName(event.target.value)
                      }
                      aria-label="Edit work name"
                    />
                  ) : (
                    work.name
                  )}
                </td>

                <td>{work.insertedOnTime || "-"}</td>
                <td>{work.updatedOnTime || "-"}</td>

                <td>
                  {editingId === work.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleUpdate(work)}
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save"}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancel}
                        disabled={saving}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => handleEdit(work)}
                        disabled={deletingId !== null || saving}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(work)}
                        disabled={deletingId !== null || saving}
                      >
                        {deletingId === work.id ? "Deleting..." : "Delete"}
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default WorkList;