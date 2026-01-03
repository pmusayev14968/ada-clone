import { useState, useEffect } from "react";
import api from "../../services/api";

// Field schemas for each resource type
const RESOURCE_SCHEMAS = {
  programs: [
    { key: "title", label: "Title", type: "text", required: true },
    { key: "level", label: "Level", type: "text", placeholder: "Bachelor or Master" },
    { key: "school", label: "School", type: "text" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "highlights", label: "Highlights", type: "array", placeholder: "Add highlight" },
  ],
  faculties: [
    { key: "name", label: "Name", type: "text", required: true },
    { key: "slug", label: "Slug", type: "text", placeholder: "e.g., business" },
    { key: "description", label: "Description", type: "textarea" },
  ],
  news: [
    { key: "title", label: "Title", type: "text", required: true },
    { key: "date", label: "Date", type: "date" },
    { key: "summary", label: "Summary", type: "textarea" },
  ],
  events: [
    { key: "title", label: "Title", type: "text", required: true },
    { key: "date", label: "Date", type: "date" },
    { key: "location", label: "Location", type: "text" },
    { key: "summary", label: "Summary", type: "textarea" },
  ],
  admissions: [
    { key: "title", label: "Title", type: "text", required: true },
    { key: "level", label: "Level", type: "text", placeholder: "Bachelor or Master" },
    { key: "deadline", label: "Deadline", type: "date" },
    { key: "requirements", label: "Requirements", type: "array", placeholder: "Add requirement" },
    { key: "steps", label: "Steps", type: "array", placeholder: "Add step" },
    {
      key: "contacts",
      label: "Contacts",
      type: "object",
      fields: [
        { key: "email", label: "Email", type: "text" },
        { key: "phone", label: "Phone", type: "text" },
      ],
    },
  ],
};

export default function ResourceForm({ resource, item, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({});
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const schema = RESOURCE_SCHEMAS[resource] || [];
  const isEditing = !!item;

  useEffect(() => {
    if (item) {
      // Deep clone to avoid mutating original
      const initialData = JSON.parse(JSON.stringify(item));
      setFormData(initialData);
    } else {
      // Initialize empty form
      const initialData = {};
      schema.forEach((field) => {
        if (field.type === "array") {
          initialData[field.key] = [];
        } else if (field.type === "object") {
          initialData[field.key] = {};
          field.fields?.forEach((f) => {
            initialData[field.key][f.key] = "";
          });
        } else {
          initialData[field.key] = "";
        }
      });
      setFormData(initialData);
    }
  }, [item, resource]);

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const handleArrayAdd = (key, placeholder) => {
    const newValue = prompt(`Enter ${placeholder || "item"}:`);
    if (newValue && newValue.trim()) {
      setFormData((prev) => ({
        ...prev,
        [key]: [...(prev[key] || []), newValue.trim()],
      }));
    }
  };

  const handleArrayRemove = (key, index) => {
    setFormData((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== index),
    }));
  };

  const handleObjectChange = (objectKey, fieldKey, value) => {
    setFormData((prev) => ({
      ...prev,
      [objectKey]: {
        ...(prev[objectKey] || {}),
        [fieldKey]: value,
      },
    }));
  };

  const validate = () => {
    for (const field of schema) {
      if (field.required) {
        const value = formData[field.key];
        if (!value || (typeof value === "string" && value.trim() === "")) {
          setError(`${field.label} is required`);
          return false;
        }
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!validate()) {
      return;
    }

    setSubmitting(true);

    try {
      if (isEditing) {
        await api.update(resource, item.id, formData);
      } else {
        await api.create(resource, formData);
      }
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const renderField = (field) => {
    const value = formData[field.key];

    if (field.type === "textarea") {
      return (
        <textarea
          value={value || ""}
          onChange={(e) => handleChange(field.key, e.target.value)}
          placeholder={field.placeholder}
          required={field.required}
          rows={4}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: 12,
            border: "1px solid var(--border)",
            background: "var(--surface2)",
            color: "var(--text)",
            fontFamily: "inherit",
            fontSize: 14,
            resize: "vertical",
          }}
        />
      );
    }

    if (field.type === "array") {
      const items = value || [];
      return (
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
            {items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 12px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                }}
              >
                <span style={{ fontSize: 14 }}>{item}</span>
                <button
                  type="button"
                  onClick={() => handleArrayRemove(field.key, idx)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "crimson",
                    cursor: "pointer",
                    fontSize: 18,
                    lineHeight: 1,
                    padding: 0,
                    width: 20,
                    height: 20,
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleArrayAdd(field.key, field.placeholder)}
            className="btn"
            style={{ fontSize: 13 }}
          >
            + Add {field.placeholder || "Item"}
          </button>
        </div>
      );
    }

    if (field.type === "object") {
      return (
        <div
          style={{
            padding: 16,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 12,
          }}
        >
          {field.fields?.map((f) => (
            <div key={f.key} style={{ marginBottom: 12 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 6,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {f.label}
              </label>
              <input
                type={f.type}
                value={(value || {})[f.key] || ""}
                onChange={(e) => handleObjectChange(field.key, f.key, e.target.value)}
                placeholder={f.placeholder}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid var(--border)",
                  background: "var(--surface2)",
                  color: "var(--text)",
                  fontFamily: "inherit",
                  fontSize: 14,
                }}
              />
            </div>
          ))}
        </div>
      );
    }

    return (
      <input
        type={field.type}
        value={value || ""}
        onChange={(e) => handleChange(field.key, e.target.value)}
        placeholder={field.placeholder}
        required={field.required}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: 12,
          border: "1px solid var(--border)",
          background: "var(--surface2)",
          color: "var(--text)",
          fontFamily: "inherit",
          fontSize: 14,
        }}
      />
    );
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 28 }}>
          {isEditing ? "Edit" : "Create"} {resource.charAt(0).toUpperCase() + resource.slice(1).slice(0, -1)}
        </h1>
        {onCancel && (
          <button className="btn" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          border: "1px solid var(--border)",
          borderRadius: 18,
          background: "var(--surface)",
          padding: 24,
          maxWidth: 700,
        }}
      >
        {error && (
          <div
            style={{
              padding: 12,
              marginBottom: 20,
              background: "rgba(220, 20, 60, 0.1)",
              border: "1px solid crimson",
              borderRadius: 12,
              color: "crimson",
            }}
          >
            {error}
          </div>
        )}

        {schema.map((field) => (
          <div key={field.key} style={{ marginBottom: 20 }}>
            <label
              style={{
                display: "block",
                marginBottom: 8,
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              {field.label}
              {field.required && <span style={{ color: "crimson" }}> *</span>}
            </label>
            {renderField(field)}
          </div>
        ))}

        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <button
            type="submit"
            className="btn btnPrimary"
            disabled={submitting}
            style={{ flex: 1 }}
          >
            {submitting ? "Saving..." : isEditing ? "Update" : "Create"}
          </button>
          {onCancel && (
            <button
              type="button"
              className="btn"
              onClick={onCancel}
              disabled={submitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
