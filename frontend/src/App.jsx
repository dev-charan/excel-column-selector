import React, { useState } from "react";
import * as XLSX from "xlsx"; // Import the Excel library
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]); // Store the Excel data
  const [columns, setColumns] = useState([]); // Store column names

  const handleFileUpload = async (event) => {
    const uploadedFile = event.target.files[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);

    try {
      // Read the file as an array buffer
      const arrayBuffer = await uploadedFile.arrayBuffer();

      // Parse the Excel file
      const workbook = XLSX.read(arrayBuffer);

      // Get the first sheet
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];

      // Convert sheet to JSON
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      // Extract column names from the first row
      if (jsonData.length > 0) {
        const columnNames = Object.keys(jsonData[0]);
        setColumns(columnNames);
        setData(jsonData);
        console.log("Data loaded:", jsonData.length, "rows");
        console.log("Columns:", columnNames);
      }
    } catch (error) {
      alert("Error reading file: " + error.message);
    }
  };

  return (
    <div className="App">
      <h1>Excel Column Selector</h1>

      <div className="upload-section">
        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileUpload}
          id="file-input"
        />
        <label htmlFor="file-input" className="upload-button">
          Choose Excel File
        </label>

        {file && <p className="file-name">Selected: {file.name}</p>}
      </div>

      {/* Show info if data is loaded */}
      {data.length > 0 && (
        <div className="info">
          <p>
            ✓ Loaded {data.length} rows with {columns.length} columns
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
