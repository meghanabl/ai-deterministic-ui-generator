  import express from "express"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.json())

// --------- PLANNER ----------
function planner(userInput) {
  const input = userInput.toLowerCase()

  if (input.includes("login")) {
    return {
      layout: "card",
      components: ["email", "password", "submit"]
    }
  }

  if (input.includes("signup")) {
    return {
      layout: "card",
      components: ["name", "email", "password", "submit"]
    }
  }

  return {
    layout: "card",
    components: ["button"]
  }
}

// --------- GENERATOR ----------
function generator(plan) {
  const ui = []

  plan.components.forEach((item) => {
    if (item === "email") {
      ui.push({
        type: "Input",
        label: "Email",
        placeholder: "Enter email"
      })
    }

    if (item === "password") {
      ui.push({
        type: "Input",
        label: "Password",
        placeholder: "Enter password"
      })
    }

    if (item === "name") {
      ui.push({
        type: "Input",
        label: "Name",
        placeholder: "Enter name"
      })
    }

    if (item === "submit") {
      ui.push({
        type: "Button",
        text: "Submit"
      })
    }

    if (item === "button") {
      ui.push({
        type: "Button",
        text: "Default Button"
      })
    }
  })

  return ui
}

// --------- EXPLAINER ----------
function explainer(plan) {
  return `The planner selected a ${plan.layout} layout and included components: ${plan.components.join(", ")} based on user intent.`
}

// --------- ROUTE ----------
app.post("/generate-ui", (req, res) => {
  const { userInput } = req.body

  const plan = planner(userInput)
  const ui = generator(plan)
  const explanation = explainer(plan)

  res.json({
    plan,
    ui,
    explanation
  })
})

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000")
})
