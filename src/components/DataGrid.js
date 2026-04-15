import { useMemo, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);

const StatusCell = ({ value }) => {
  return (
    <span
      style={{
        padding: "6px 10px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: 600,
        color: value ? "#166534" : "#991b1b",
        backgroundColor: value ? "#dcfce7" : "#fee2e2"
      }}
    >
      {value ? "Active" : "Inactive"}
    </span>
  );
};

const DataGrid = ({ data }) => {
  const [searchText, setSearchText] = useState("");

  const rowData = useMemo(() => {
    return data.map((emp) => ({
      ...emp,
      fullName: `${emp.firstName} ${emp.lastName}`,
      skillsText: emp.skills.join(", ")
    }));
  }, [data]); //render only when data changes : useMemo

  const filteredData = useMemo(() => {
    const value = searchText.toLowerCase();

    return rowData.filter((row) => {
      return (
        row.fullName.toLowerCase().includes(value) ||
        row.department.toLowerCase().includes(value) ||
        row.position.toLowerCase().includes(value) ||
        row.location.toLowerCase().includes(value) ||
        row.email.toLowerCase().includes(value)
      );
    });
  }, [rowData, searchText]);

  const columnDefs = useMemo(
    () => [
      { headerName: "ID", field: "id", width: 90 },
      { headerName: "Full Name", field: "fullName", minWidth: 180 },
      { headerName: "Email", field: "email", minWidth: 220 },
      { headerName: "Department", field: "department", minWidth: 140 },
      { headerName: "Position", field: "position", minWidth: 180 },
      {
        headerName: "Salary",
        field: "salary",
        minWidth: 130,
        valueFormatter: (params) => `$${params.value.toLocaleString()}`
      },
      {
        headerName: "Hire Date",
        field: "hireDate",
        minWidth: 140,
        valueFormatter: (params) =>
          new Date(params.value).toLocaleDateString("en-US")
      },
      { headerName: "Age", field: "age", width: 100 },
      { headerName: "Location", field: "location", minWidth: 130 },
      { headerName: "Rating", field: "performanceRating", width: 110 },
      { headerName: "Projects", field: "projectsCompleted", width: 120 },
      {
        headerName: "Status",
        field: "isActive",
        minWidth: 130,
        cellRenderer: StatusCell
      },
      {
        headerName: "Manager",
        field: "manager",
        minWidth: 170,
        valueFormatter: (params) => params.value || "—"
      },
      { headerName: "Skills", field: "skillsText", minWidth: 240 }
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      floatingFilter: true
    }),
    []
  );

  return (
    <div className="grid-wrapper">
      <div className="toolbar">
        <input
          type="text"
          placeholder="Search by name, department, position, email..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div
        className="ag-theme-alpine"
        style={{width: "100%" }}
      >
        <AgGridReact
          rowData={filteredData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={8}
          animateRows={true}
          domLayout="autoHeight" 
        />
      </div>
    </div>
  );
};

export default DataGrid;