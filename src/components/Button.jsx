 function Button({ text }) {
  return (
    <button
      onClick={() => alert(text + " clicked")}
      style={{
        marginTop: "10px",
        padding: "8px 16px",
        borderRadius: "8px",
        border: "none",
        backgroundColor: "#0071e3",
        color: "white",
        cursor: "pointer"
      }}
    >
      {text}
    </button>
  )
}

export default Button
