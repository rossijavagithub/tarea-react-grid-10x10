import { useState } from "react"
import "./index.css"

function App() {
  const [selectedRow, setSelectedRow] = useState(0)
  const [selectedCol, setSelectedCol] = useState(0)

  const rows = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  const cols = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

  function moveSelection(direction) {
    if (direction === "left" && selectedCol > 0) {
      setSelectedCol(selectedCol - 1)
    }

    if (direction === "right" && selectedCol < 9) {
      setSelectedCol(selectedCol + 1)
    }

    if (direction === "up" && selectedRow > 0) {
      setSelectedRow(selectedRow - 1)
    }

    if (direction === "down" && selectedRow < 9) {
      setSelectedRow(selectedRow + 1)
    }
  }

  function selectCell(row, col) {
    setSelectedRow(row)
    setSelectedCol(col)
  }

  return (
    <div className="app">
      <div className="grid">
        {rows.map((row) => {
          return cols.map((col) => {
            const isSelected = row === selectedRow && col === selectedCol

            return (
              <div
                key={`${row}-${col}`}
                className={isSelected ? "cell selected" : "cell"}
                onClick={() => selectCell(row, col)}
              ></div>
            )
          })
        })}
      </div>

      <div className="buttons">
        <button onClick={() => moveSelection("left")}>←</button>
        <button onClick={() => moveSelection("right")}>→</button>
        <button onClick={() => moveSelection("up")}>↑</button>
        <button onClick={() => moveSelection("down")}>↓</button>
      </div>
    </div>
  )
}

export default App