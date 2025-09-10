import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import DatePicker from 'react-date-picker';
import 'react-date-picker/dist/DatePicker.css'
import 'react-calendar/dist/Calendar.css';
import ErrorMessage from "./ErrorMessage";
import { categories } from "../data/categories";
import type { DraftExpense, Value } from "../types";
import { useBudget } from "../hooks/useBudget";

export default function ExpenseForm() {
  const [expense, setExpense] = useState<DraftExpense>({
    expenseName: '',
    amount: 0,
    category: '',
    date: new Date()
  })

  const [error, setError] = useState('')
  const [previousAmount, setPreviousAmount] = useState(0)
  const { dispatch, state, reminingBudget } = useBudget()

  useEffect(() => {
    if(state.editingId) {
      const editingExpense = state.expenses.filter( currentExpense => currentExpense.id === state.editingId )[0]
      setExpense(editingExpense)
      setPreviousAmount(editingExpense.amount)
    }
  }, [state.editingId])

  const handleChange = (e : ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement> ) => {
    const { name, value } = e.target
    const isAmountField = ['amount'].includes(name)
    setExpense({
      ...expense,
      [name] : isAmountField ? +value : value
    })
  }

  const handleChangeDate = (value : Value) => {
    setExpense({
      ...expense,
      date: value
    })
  }

  const handleSubmit = (e : FormEvent<HTMLFormElement> ) => {
    e.preventDefault()

    // Validación
    if(Object.values(expense).includes('')) {
      setError('Todos los campos son obligatorios')
      return
    }

     // Validar que no me pase del límite
    if((expense.amount - previousAmount) > reminingBudget) {
      setError('Ese gasto sobrepasa el prespuesto')
      return
    }

    
    // Agregar o actuliazar el gasto
    if (state.editingId) {
      dispatch({type: 'update-expense', payload: {expense: {id: state.editingId, ...expense}} })
    } else {
      dispatch({type: 'add-expense', payload: { expense }})
    }

    // Reiniciar state
    setExpense({
      amount: 0,
      expenseName: '',
      category: '',
      date: new Date()
    })
  }


  return (
    <form  
      className="space-y-5"
      onSubmit={handleSubmit}
    >
      <legend
        className="uppercase text-center text-2xl font-black border-b-4 border-blue-500 py-2"
      >
       {state.editingId ? 'Guardar Cambios' : 'Nuevo Gasto'}
      </legend>
     
      { error && <ErrorMessage>{error}</ErrorMessage>} 
      <div className="flex flex-col gap-2">
        <label 
          htmlFor="expenseName"
          className="text-xl"
        >
          Nombre del Gasto:
        </label>
        <input 
          type="text"
          id="expenseName"
          placeholder="Añade el nombre del gasto"
          className="bg-slate-100 p-2"
          name="expenseName"
          value={expense.expenseName}
          onChange={ handleChange}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label 
          htmlFor="amount"
          className="text-xl"
        >
          Cantidad:
        </label>
        <input 
          type="number"
          id="amount"
          placeholder="Añade la cantidad del gasto: ej. 300"
          className="bg-slate-100 p-2"
          name="amount"
          value={expense.amount}
          onChange={ handleChange}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label 
          htmlFor="category"
          className="text-xl"
        >
          Categoría:
        </label>
        <select 
          id="category"
          className="bg-slate-100 p-2"
          name="category"
          value={expense.category}
          onChange={ handleChange}
        >
          <option value="">-- Selecione --</option>
          {categories.map( category => (
            <option
              key={category.id} 
              value={category.id}
            >
              {category.name}
            </option>
          ))}

        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label 
          htmlFor="date"
          className="text-xl"
        >
          Fecha Gastos:
        </label>
        <DatePicker
          className="bg-slate-100 p-2 b-0"
          value={expense.date}
          onChange={handleChangeDate}
        />
      </div>

      <input 
        type="submit"
        className="bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold rounded-lg"
        value={state.editingId ? 'Guardar Cambios' : "Registrar Gasto"}
      />
    </form>
  )
}
