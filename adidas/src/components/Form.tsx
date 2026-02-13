import { useEffect, type ChangeEvent, type Dispatch, type SetStateAction } from "react"
import type { Itodo } from "../App"

export type TCategory = "food" | "transport" | "fun" | ""

export interface  IFormData  extends Omit<Itodo, "id"> { }

export const initialFormData = {
    name: "",
    complited: false
}as IFormData

interface IFormProps {
    formData: IFormData,
    setFormData: Dispatch<SetStateAction<IFormData>>,
    handleSubmit: (e: FormEvent<HTMLFormElement>) => void
}



export const Form = (
    { formData, setFormData, handleSubmit }: IFormProps
) => {
    const handleFormChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target
        setFormData((old) => ({ ...old, [name]: value }))
    }

    useEffect(() => {console.log(formData)},
    [formData])

    return (
        <div className="todo-form">
        <input
          type="text"
          className="todo-input"
          placeholder="Введите новую задачу..."
        />
        <button type="button" className="btn btn-add">
          Добавить
        </button>
      </div>
    )
}