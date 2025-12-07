import { useState } from "react";

export default function AddRecipeForm() {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !ingredients || !steps) return alert("Fill all fields");
    alert("Recipe submitted! (mock)");
    setTitle(""); setIngredients(""); setSteps("");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">Add New Recipe</h2>
      <input 
        type="text" 
        placeholder="Title" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        className="w-full p-2 border rounded mb-2"
      />
      <textarea 
        placeholder="Ingredients (comma separated)" 
        value={ingredients} 
        onChange={(e) => setIngredients(e.target.value)} 
        className="w-full p-2 border rounded mb-2"
      />
      <textarea 
        placeholder="Steps (comma separated)" 
        value={steps} 
        onChange={(e) => setSteps(e.target.value)} 
        className="w-full p-2 border rounded mb-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Submit
      </button>
    </form>
  );
}

