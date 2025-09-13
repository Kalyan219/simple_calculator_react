import React, { useState } from 'react'
import CalculatorButton from './CalculatorButton'

const Calculator = () => {
  const [curVal, setCurVal] = useState('')
  const [prevVal, setPrevVal] = useState('')
  const [op, setOp] = useState('')

  const handleDecimalClick = (i) => {
    setCurVal(prev => prev+i)
  }

  const handleClear = () => {
    setCurVal('')
    setPrevVal('')
    setOp('')
  }

  const handlePercent = () => {
    setCurVal((prev) => prev / 100)
  }

  const handleSqrt = () => {
    setCurVal((prev) => Math.sqrt(prev))
  }

  const handleOp = (op) => {
    setOp(op)
    setPrevVal(curVal)
    setCurVal('')
  }

  const handleEquals = () => {
    if(op === '÷') {
        setCurVal(parseFloat(prevVal) / parseFloat(curVal))
        setPrevVal('')
        setOp('')
    }else if (op === '×') {
        setCurVal(parseFloat(prevVal) * parseFloat(curVal))
        setPrevVal('')
        setOp('')
    }else if(op === '-') {
        setCurVal(parseFloat(prevVal) - parseFloat(curVal))
        setPrevVal('')
        setOp('')
    }else if (op === '='){
        setCurVal(parseFloat(prevVal) + parseFloat(curVal))
        setPrevVal('')
        setOp('')
    }
  }

  const handleDisplay = () => {
    if(curVal.length === 0 ){
        return '0';
    } else if(curVal === '.'){
       return '0.'
    } else {
        return parseFloat(curVal).toLocaleString()
    }
  }

  return (
    <div className='bg-white p-5 rounded-2xl'>
        <div className='bg-gray-200 p-3 text-right text-6xl
        rounded-xl mb-6 shadow-sm'>{handleDisplay()}</div>
     <div className='grid grid-cols-4 gap-4'>
      <CalculatorButton className='bg-red-200 text-red-400' onClick={() => handleClear()}>C</CalculatorButton>
      <CalculatorButton onClick={() => handlePercent()}>%</CalculatorButton>
      <CalculatorButton onClick={() => handleSqrt()}>√</CalculatorButton>
      <CalculatorButton className='bg-orange-400 text-white' onClick={() => handleOp('÷')}>÷</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('1')}>1</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('2')}>2</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('3')}>3</CalculatorButton>
      <CalculatorButton className='bg-orange-400 text-white' onClick={() => handleOp('×')}>×</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('4')}>4</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('5')}>5</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('6')}>6</CalculatorButton>
      <CalculatorButton className='bg-orange-400 text-white' onClick={() => handleOp('-')}>-</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('7')}>7</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('8')}>8</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('9')}>9</CalculatorButton>
      <CalculatorButton className='bg-orange-400 text-white' onClick={() => handleOp('+')}>+</CalculatorButton>
      <CalculatorButton className='col-span-2 aspect-auto' onClick={() => handleDecimalClick('0')}>0</CalculatorButton>
      <CalculatorButton onClick={() => handleDecimalClick('.')}>.</CalculatorButton>
      <CalculatorButton className='bg-green-400 text-white' onClick={() => handleEquals()}>=</CalculatorButton>
     </div>
    </div>
  )
}

export default Calculator