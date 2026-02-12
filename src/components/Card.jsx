export default function Card({ children }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "8px",
        width: "300px"
      }}
    >
      {children}
    </div>
  )
}
