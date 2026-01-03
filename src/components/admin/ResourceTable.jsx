import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

export default function ResourceTable({ items, resource, onDelete }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");

  const filteredAndSorted = useMemo(() => {
    let result = [...items];

    // Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((item) => {
        const searchableText = JSON.stringify(item).toLowerCase();
        return searchableText.includes(query);
      });
    }

    // Sort
    if (sortField) {
      result.sort((a, b) => {
        const aVal = a[sortField] || "";
        const bVal = b[sortField] || "";
        const comparison = String(aVal).localeCompare(String(bVal));
        return sortDirection === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [items, searchQuery, sortField, sortDirection]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getDisplayValue = (item, field) => {
    const value = item[field];
    if (Array.isArray(value)) {
      return value.length > 0 ? `${value.length} items` : "—";
    }
    if (typeof value === "object" && value !== null) {
      return Object.keys(value).length > 0 ? "Object" : "—";
    }
    return value || "—";
  };

  const getMainField = () => {
    if (resource === "programs" || resource === "news" || resource === "events" || resource === "admissions") {
      return "title";
    }
    if (resource === "faculties") {
      return "name";
    }
    return "id";
  };

  const mainField = getMainField();

  return (
    <div>
      {/* Search */}
      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: "100%",
            maxWidth: 400,
            padding: "12px",
            borderRadius: 12,
            border: "1px solid var(--border)",
            background: "var(--surface2)",
            color: "var(--text)",
            fontFamily: "inherit",
            fontSize: 14,
          }}
        />
      </div>

      {/* Table */}
      <div
        style={{
          border: "1px solid var(--border)",
          borderRadius: 18,
          background: "var(--surface)",
          overflow: "hidden",
        }}
      >
        {filteredAndSorted.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", opacity: 0.7 }}>
            {searchQuery ? "No items match your search." : "No items found."}
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--surface2)" }}>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 700,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    cursor: "pointer",
                  }}
                  onClick={() => handleSort("id")}
                >
                  ID {sortField === "id" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 700,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    cursor: "pointer",
                  }}
                  onClick={() => handleSort(mainField)}
                >
                  {mainField.charAt(0).toUpperCase() + mainField.slice(1)}{" "}
                  {sortField === mainField && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: 700,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Details
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "right",
                    fontWeight: 700,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSorted.map((item) => (
                <tr
                  key={item.id}
                  style={{
                    borderBottom: "1px solid var(--border)",
                    transition: "background 150ms ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--surface2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <td style={{ padding: "16px", fontFamily: "monospace", opacity: 0.7, fontSize: 13 }}>
                    {item.id}
                  </td>
                  <td style={{ padding: "16px", fontWeight: 600 }}>
                    {getDisplayValue(item, mainField)}
                  </td>
                  <td style={{ padding: "16px", opacity: 0.8, fontSize: 14 }}>
                    {resource === "programs" && (
                      <>
                        {item.level && <span style={{ marginRight: 12 }}>{item.level}</span>}
                        {item.school && <span>{item.school}</span>}
                      </>
                    )}
                    {resource === "news" && item.date && <span>{item.date}</span>}
                    {resource === "events" && (
                      <>
                        {item.date && <span style={{ marginRight: 12 }}>{item.date}</span>}
                        {item.location && <span>{item.location}</span>}
                      </>
                    )}
                    {resource === "admissions" && (
                      <>
                        {item.level && <span style={{ marginRight: 12 }}>{item.level}</span>}
                        {item.deadline && <span>Deadline: {item.deadline}</span>}
                      </>
                    )}
                    {resource === "faculties" && item.slug && (
                      <span style={{ fontFamily: "monospace", opacity: 0.6 }}>{item.slug}</span>
                    )}
                  </td>
                  <td style={{ padding: "16px", textAlign: "right" }}>
                    <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                      <Link
                        to={`/admin/${resource}/${item.id}/edit`}
                        className="btn"
                        style={{ padding: "8px 12px", fontSize: 13, textDecoration: "none" }}
                      >
                        Edit
                      </Link>
                      <button
                        className="btn"
                        onClick={() => onDelete(item.id)}
                        style={{
                          padding: "8px 12px",
                          fontSize: 13,
                          background: "transparent",
                          color: "crimson",
                          borderColor: "crimson",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {searchQuery && (
        <p style={{ marginTop: 12, fontSize: 13, opacity: 0.7 }}>
          Showing {filteredAndSorted.length} of {items.length} items
        </p>
      )}
    </div>
  );
}

