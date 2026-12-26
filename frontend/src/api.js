
const API_URL = "http://127.0.0.1:8000";

export async function getDashboard() {
  const response = await fetch(`${API_URL}/api/dashboard`);
  if (!response.ok) throw new Error("Unable to load dashboard");
  return response.json();
}

export async function addWeight(weight) {
  const response = await fetch(`${API_URL}/api/weights`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ weight: Number(weight) })
  });

  if (!response.ok) throw new Error("Unable to save weight");
  return response.json();
}

export async function getWeights() {
  const response = await fetch(`${API_URL}/api/weights`);
  if (!response.ok) throw new Error("Unable to load weights");
  return response.json();
}

export async function completeWorkout(workout_name) {
  const response = await fetch(`${API_URL}/api/workouts/complete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ workout_name })
  });

  if (!response.ok) throw new Error("Unable to save workout");
  return response.json();
}

export async function getWorkouts() {
  const response = await fetch(`${API_URL}/api/workouts`);
  if (!response.ok) throw new Error("Unable to load workouts");
  return response.json();
}
