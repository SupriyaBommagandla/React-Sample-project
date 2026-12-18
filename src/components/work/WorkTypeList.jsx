import { useEffect, useState } from "react";
import { getAllWorkTypes, updateWorkType, deleteWorkType } from "../../services/workTypeService";

function WorkTypeList({ refreshKey }) {
  const [workTypes, setWorktypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editedName, setEditedName] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadWorkTypes() {
      try {
       const response = await getAllWorkTypes();

console.log("API DATA:", response.data);
console.log("ARRAY CHECK:", Array.isArray(response.data));

setWorktypes(response.data);

        if (!cancelled) {
          setWorktypes(response.data);
          setError("");
        }
      } catch (error) {
        console.error("Error fetching worktypes:", error);

        if (!cancelled) {
          setError("Unable to load worktype records.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadWorkTypes();

    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const fetchWorkTypes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllWorkTypes();
      setWorktypes(response.data);
    } catch (error) {
      console.error("Error fetching worktypes:", error);
      setError("Unable to load worktype records.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (workType) => {
    setEditingId(workType.id);
    setEditedName(workType.name);
    setError("");
  };

  const handleUpdate = async (workType) => {
    if (!editedName.trim()) {
      setError("Worktype name is required.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateWorkType({
        ...workType,
        name: editedName.trim(),
      });

      setEditingId(null);
      await fetchWorkTypes();
    } catch (error) {
      console.error("Error updating worktype:", error);
      setError("Failed to update worktype.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditedName("");
    setError("");
  };

  const handleDelete = async (workType) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${workType.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(workType.id);
      setError("");

      await deleteWorkType(workType.id);

      if (editingId === workType.id) {
        setEditingId(null);
        setEditedName("");
      }

      await fetchWorkTypes();
    } catch (error) {
      console.error("Error deleting worktype:", error);
      setError("Failed to delete worktype.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading && workTypes.length === 0) {
    return <p>Loading worktypes...</p>;
  }

  return (
    <div>
      <h2>Worktype List</h2>

      {error && <p role="alert">{error}</p>}

      {workTypes.length === 0 ? (
        <p>No worktype records found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Worktype Name</th>
              <th>Inserted On</th>
              <th>Updated On</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {workTypes.map((workType) => (
              <tr key={workType.id}>
                <td>{workType.id}</td>

                <td>
                  {editingId === workType.id ? (
                    <input
                      type="text"
                      value={editedName}
                      onChange={(event) =>
                        setEditedName(event.target.value)
                      }
                      aria-label="Edit worktype name"
                    />
                  ) : (
                    workType.name
                  )}
                </td>

                <td>{workType.insertedOnTime || "-"}</td>
                <td>{workType.updatedOnTime || "-"}</td>

                <td>
                  {editingId === workType.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleUpdate(workType)}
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
                        onClick={() => handleEdit(workType)}
                        disabled={deletingId !== null || saving}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(workType)}
                        disabled={deletingId !== null || saving}
                      >
                        {deletingId === workType.id ? "Deleting..." : "Delete"}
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

export default WorkTypeList;