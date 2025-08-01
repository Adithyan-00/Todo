import { createStore } from "redux";

const initial = {todo:[]};

const addTodo = 'addtodo'
const deleteTodo = 'deletetodo'

export const AddTodo = (text) => ({type: addTodo, payload :text})
export const DeleteTodo = (index) => ({type:deleteTodo , payload : index})

function Todo(state = initial, action){
    switch(action.type){
        case addTodo :
            return{
                todo:[...state.todo, {text:action.payload}]
            }
        case deleteTodo :
            return{
                ...state,
                todo:state.todo.filter((todo , index)=> index !== action.payload)
            }
        default : return state
    }
}

const store = createStore(Todo)
export default store