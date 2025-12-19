import { useEffect, useState } from "react";

function App() {
  const [marks, setMarks] = useState("");
  const [category, setCategory] = useState("");
  const [scholarships, setScholarships] = useState([]);

  const fetchScholarships = async () => {
    const res = await fetch("http://localhost:5000/api/scholarships");
    const data = await res.json();

    // Filter logic
    const eligible = data.filter(
      (s) =>
        marks >= s.minMarks &&
        (category === "" || s.category === category)
    );

    setScholarships(eligible);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🎓 Smart Scholarship Finder</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="number"
          placeholder="Enter your marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="General">General</option>
          <option value="OBC">OBC</option>
          <option value="SC">SC</option>
          <option value="ST">ST</option>
        </select>

        <button onClick={fetchScholarships} style={{ marginLeft: "10px" }}>
          Find Scholarships
        </button>
      </div>

      {scholarships.length === 0 ? (
        <p>No eligible scholarships</p>
      ) : (
        scholarships.map((s, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{s.name}</h3>
            <p>Provider: {s.provider}</p>
            <p>Minimum Marks: {s.minMarks}</p>
            <p>Amount: ₹{s.amount}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
