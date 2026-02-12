 import { useState, useEffect } from "react"
import Button from "./components/Button"
import Input from "./components/Input"

function App() {
  const [uiData, setUiData] = useState([])
  const [userInput, setUserInput] = useState("")
  const [explanation, setExplanation] = useState("")
  const [loading, setLoading] = useState(false)

  // Persistent History
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("uiHistory")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("uiHistory", JSON.stringify(history))
  }, [history])

  const handleGenerate = async () => {
    try {
      if (!userInput.trim()) return
      setLoading(true)

      const response = await fetch("http://localhost:5000/generate-ui", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userInput })
      })

      const data = await response.json()

      if (data.ui && Array.isArray(data.ui)) {
        setUiData(data.ui)
        setExplanation(data.explanation || "")

        const newVersion = {
          ui: data.ui,
          explanation: data.explanation || ""
        }

        setHistory((prev) => [...prev, newVersion])
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRollback = (version) => {
    setUiData(version.ui)
    setExplanation(version.explanation)
  }

  const handleClearHistory = () => {
    setHistory([])
    localStorage.removeItem("uiHistory")
  }

  const baseFont =
    '-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif'

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        fontFamily: baseFont,
        color: "#1d1d1f",
        paddingTop: "100px"
      }}
    >
      {/* TITLE */}
      <div style={{ textAlign: "center", marginBottom: "70px" }}>
        <h1 style={{ fontSize: "48px", fontWeight: "600", marginBottom: "10px" }}>
          AI UI Builder
        </h1>
        <p style={{ fontSize: "18px", color: "#6e6e73" }}>
          Describe your interface. We’ll generate it.
        </p>
      </div>

      {/* INPUT SECTION */}
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <textarea
          style={{
            width: "100%",
            minHeight: "110px",
            padding: "16px 18px",
            fontSize: "16px",
            borderRadius: "12px",
            border: "1px solid #e5e5ea",
            backgroundColor: "#ffffff",
            outline: "none",
            resize: "none",
            fontFamily: baseFont
          }}
          placeholder="Create login form"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />

        <div style={{ textAlign: "center", marginTop: "25px" }}>
          <button
            onClick={handleGenerate}
            style={{
              padding: "12px 28px",
              borderRadius: "999px",
              border: "none",
              backgroundColor: "#0071e3",
              color: "#ffffff",
              fontSize: "16px",
              fontWeight: "500",
              fontFamily: baseFont,
              cursor: "pointer"
            }}
          >
            {loading ? "Generating…" : "Generate"}
          </button>
        </div>
      </div>

      {/* PREVIEW */}
      <div style={{ maxWidth: "600px", margin: "60px auto" }}>
        {uiData.length > 0 && (
          <>
            <h2
              style={{
                fontSize: "24px",
                fontWeight: "500",
                marginBottom: "25px"
              }}
            >
              Preview
            </h2>

            {uiData.map((item, index) => {
              if (item.type === "Input") {
                return (
                  <Input
                    key={index}
                    label={item.label}
                    placeholder={item.placeholder}
                  />
                )
              }

              if (item.type === "Button") {
                return <Button key={index} text={item.text} />
              }

              return null
            })}

            {explanation && (
              <p
                style={{
                  marginTop: "30px",
                  fontSize: "14px",
                  color: "#6e6e73",
                  lineHeight: "1.6"
                }}
              >
                {explanation}
              </p>
            )}
          </>
        )}
      </div>

      {/* VERSION HISTORY */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto 80px",
          textAlign: "center"
        }}
      >
        <div style={{ marginBottom: "15px", fontSize: "14px", color: "#6e6e73" }}>
          Version History
        </div>

        {history.length === 0 && (
          <div style={{ fontSize: "14px", color: "#6e6e73" }}>
            No versions yet
          </div>
        )}

        {history.map((version, index) => (
          <button
            key={index}
            onClick={() => handleRollback(version)}
            style={{
              margin: "6px",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid #d2d2d7",
              backgroundColor: "#ffffff",
              fontSize: "14px",
              fontFamily: baseFont,
              cursor: "pointer"
            }}
          >
            Version {index + 1}
          </button>
        ))}

        {history.length > 0 && (
          <div style={{ marginTop: "15px" }}>
            <button
              onClick={handleClearHistory}
              style={{
                padding: "6px 16px",
                borderRadius: "999px",
                border: "1px solid #d2d2d7",
                backgroundColor: "#ffffff",
                fontSize: "13px",
                fontFamily: baseFont,
                cursor: "pointer"
              }}
            >
              Clear History
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
