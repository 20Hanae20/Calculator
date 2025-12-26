import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)

  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num))
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForNewValue(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const handlePercent = () => {
    const value = parseFloat(display) / 100
    setDisplay(String(value))
  }

  const handleToggleSign = () => {
    if (display !== '0') {
      setDisplay(display.charAt(0) === '-' ? display.slice(1) : '-' + display)
    }
  }

  const formatDisplay = (value) => {
    const num = parseFloat(value)
    if (isNaN(num)) return '0'
    
    // Format large numbers
    if (Math.abs(num) >= 1e15) {
      return num.toExponential(6)
    }
    
    // Format with appropriate decimal places
    const str = num.toString()
    if (str.length > 9) {
      return num.toPrecision(9)
    }
    
    return str
  }

  return (
    <div className="calculator">
      <div className="display">{formatDisplay(display)}</div>
      <div className="buttons">
        <button className="button function" onClick={clear}>AC</button>
        <button className="button function" onClick={handleToggleSign}>+/-</button>
        <button className="button function" onClick={handlePercent}>%</button>
        <button 
          className={`button operator ${operation === '÷' ? 'active' : ''}`}
          onClick={() => performOperation('÷')}
        >
          ÷
        </button>
        
        <button className="button number" onClick={() => inputNumber(7)}>7</button>
        <button className="button number" onClick={() => inputNumber(8)}>8</button>
        <button className="button number" onClick={() => inputNumber(9)}>9</button>
        <button 
          className={`button operator ${operation === '×' ? 'active' : ''}`}
          onClick={() => performOperation('×')}
        >
          ×
        </button>
        
        <button className="button number" onClick={() => inputNumber(4)}>4</button>
        <button className="button number" onClick={() => inputNumber(5)}>5</button>
        <button className="button number" onClick={() => inputNumber(6)}>6</button>
        <button 
          className={`button operator ${operation === '-' ? 'active' : ''}`}
          onClick={() => performOperation('-')}
        >
          −
        </button>
        
        <button className="button number" onClick={() => inputNumber(1)}>1</button>
        <button className="button number" onClick={() => inputNumber(2)}>2</button>
        <button className="button number" onClick={() => inputNumber(3)}>3</button>
        <button 
          className={`button operator ${operation === '+' ? 'active' : ''}`}
          onClick={() => performOperation('+')}
        >
          +
        </button>
        
        <button className="button number zero" onClick={() => inputNumber(0)}>0</button>
        <button className="button number" onClick={inputDecimal}>.</button>
        <button className="button operator equals" onClick={handleEquals}>=</button>
      </div>
    </div>
  )
}

export default App

