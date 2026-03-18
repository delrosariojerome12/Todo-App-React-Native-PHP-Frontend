import { useEffect, useState } from "react";
import axios from "axios";

interface Todo {
  id: number;
  title: string;
  notes?: string;
  completed: number; // 0 or 1
}

const API = "http://192.168.100.4/todo-list";

export const useAppHooks = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);

  // 📥 GET TODOS
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/todos`);
      setTodos(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ➕ CREATE TODO
  const addTodo = async (title: string, notes?: string) => {
    try {
      await axios.post(`${API}/api/todos`, {
        title,
        notes,
      });
      fetchTodos(); // refresh
    } catch (err) {
      console.error("Create error:", err);
    }
  };

  // ✏️ UPDATE TODO (complete / notes)
  const updateTodo = async (id: number, data: Partial<Todo>) => {
    try {
      console.log("see data", data);

      await axios.post(`${API}/api/todos/${id}`, data);

      fetchTodos();
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  // 🔄 TOGGLE COMPLETE
  const toggleTodo = async (todo: Todo) => {
    try {
      await updateTodo(todo.id, {
        completed: todo.completed == 1 ? 0 : 1,
      });
    } catch (err) {
      console.error("Toggle error:", err);
    }
  };

  // ❌ DELETE TODO
  const deleteTodo = async (id: number) => {
    try {
      await axios.post(`${API}/api/todos/delete/${id}`);
      fetchTodos();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return {
    todos,
    loading,
    fetchTodos,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
  };
};
