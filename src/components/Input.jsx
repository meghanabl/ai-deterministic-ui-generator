export default function Input({ label, placeholder }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>{label}</label>
      <br />
      <input
        placeholder={placeholder}
        style={{
          padding: "6px",
          width: "200px"
        }}
      />
    </div>
  )
}
