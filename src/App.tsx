import "./App.css";

const grades = [
  { subject: "Web System Development", grade: 90 },
  { subject: "Intermediate Programming", grade: 92 },
  { subject: "Object-Oriented Programming", grade: 88 },
];

export default function App() {
  return (
    <div className="grade-container">
      <div className="grade-card">
        <h1>My Grades</h1>
        <p className="subtitle">
          View your grades by subject.
        </p>
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Grade</th>
            </tr>
          </thead>

          <tbody>
            {grades.map((item) => (
              <tr key={item.subject}>
                <td>{item.subject}</td>
                <td>{item.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}