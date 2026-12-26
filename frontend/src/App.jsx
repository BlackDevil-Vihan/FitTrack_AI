
import { useState } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState("Dashboard");

  const [goal, setGoal] = useState("Weight Loss");
  const [level, setLevel] = useState("Beginner");
  const [days, setDays] = useState("3");
  const [plan, setPlan] = useState([]);

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [bmiResult, setBmiResult] = useState(null);

  const [diet, setDiet] = useState("Vegetarian");
  const [nutritionGoal, setNutritionGoal] = useState("Weight Loss");
  const [meals, setMeals] = useState([]);

  const [currentWeight, setCurrentWeight] = useState(77);
  const [targetWeight, setTargetWeight] = useState(72);
  const [weightHistory, setWeightHistory] = useState([77]);
  const [completedWorkouts, setCompletedWorkouts] = useState(0);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const menu = [
    "Dashboard",
    "Workout Planner",
    "BMI Calculator",
    "Nutrition Planner",
    "Progress Tracker",
    "Fitness Assistant"
  ];

  const workoutData = {
    "Weight Loss": [
      ["Cardio", "Jumping Jacks", "3 sets × 30 seconds"],
      ["Cardio", "High Knees", "3 sets × 30 seconds"],
      ["Legs", "Bodyweight Squats", "3 sets × 12 reps"],
      ["Chest", "Push-ups", "3 sets × 10 reps"],
      ["Core", "Plank", "3 sets × 30 seconds"],
      ["Recovery", "Walking and Stretching", "20 minutes"]
    ],
    "Muscle Gain": [
      ["Chest", "Push-ups", "3 sets × 12 reps"],
      ["Legs", "Squats", "4 sets × 12 reps"],
      ["Back", "Superman Exercise", "3 sets × 12 reps"],
      ["Arms", "Bicep Curls", "3 sets × 12 reps"],
      ["Core", "Plank", "3 sets × 30 seconds"],
      ["Recovery", "Light Stretching", "15 minutes"]
    ],
    "General Fitness": [
      ["Cardio", "Brisk Walking", "15 minutes"],
      ["Legs", "Squats", "3 sets × 12 reps"],
      ["Chest", "Push-ups", "3 sets × 10 reps"],
      ["Core", "Plank", "3 sets × 30 seconds"],
      ["Flexibility", "Stretching", "10 minutes"],
      ["Cardio", "Jumping Jacks", "3 sets × 20 reps"]
    ]
  };

  function generateWorkout() {
    const exercises = workoutData[goal];
    const totalDays = Number(days);

    const generated = Array.from({ length: totalDays }, (_, i) => ({
      day: `Day ${i + 1}`,
      exercises: [
        exercises[(i * 2) % exercises.length],
        exercises[(i * 2 + 1) % exercises.length]
      ]
    }));

    setPlan(generated);
  }

  function calculateBMI() {
    if (!height || !weight || !age ||
      Number(height) <= 0 ||
      Number(weight) <= 0 ||
      Number(age) <= 0) {
      alert("Please enter valid height, weight and age.");
      return;
    }

    const heightM = Number(height) / 100;
    const bmi = Number(weight) / (heightM * heightM);

    const category =
      bmi < 18.5 ? "Underweight" :
      bmi < 25 ? "Normal range" :
      bmi < 30 ? "Overweight" : "Obesity range";

    const bmr = gender === "Male"
      ? 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) + 5
      : 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) - 161;

    setBmiResult({
      bmi: bmi.toFixed(1),
      category,
      calories: Math.round(bmr * 1.375)
    });
  }

  function generateMeals() {
    const mealPlans = {
      Vegetarian: {
        "Weight Loss": [
          ["Breakfast", "Oats with milk and fruit"],
          ["Lunch", "Dal, 2 chapatis and vegetable salad"],
          ["Snack", "Fruit and roasted chana"],
          ["Dinner", "Paneer with vegetables and roti"]
        ],
        "Muscle Gain": [
          ["Breakfast", "Oats, milk, banana and nuts"],
          ["Lunch", "Rice, dal, paneer and vegetables"],
          ["Snack", "Milk, banana and peanut butter"],
          ["Dinner", "Soy chunks, chapati and curd"]
        ],
        "General Fitness": [
          ["Breakfast", "Vegetable poha and milk"],
          ["Lunch", "Rice, dal and mixed vegetables"],
          ["Snack", "Fruit and nuts"],
          ["Dinner", "Chapati, paneer and salad"]
        ]
      },
      "Non-Vegetarian": {
        "Weight Loss": [
          ["Breakfast", "Boiled eggs and whole wheat toast"],
          ["Lunch", "Grilled chicken, rice and vegetables"],
          ["Snack", "Fruit and curd"],
          ["Dinner", "Egg curry and chapati"]
        ],
        "Muscle Gain": [
          ["Breakfast", "Eggs, oats and milk"],
          ["Lunch", "Chicken, rice and vegetables"],
          ["Snack", "Banana and curd"],
          ["Dinner", "Fish or chicken with chapati"]
        ],
        "General Fitness": [
          ["Breakfast", "Omelette and whole wheat toast"],
          ["Lunch", "Rice, chicken and vegetables"],
          ["Snack", "Fruit and nuts"],
          ["Dinner", "Egg curry and chapati"]
        ]
      }
    };

    setMeals(mealPlans[diet][nutritionGoal]);
  }

  function updateWeight() {
    const value = Number(currentWeight);

    if (!Number.isFinite(value) || value <= 0 || value > 500) {
      alert("Enter a valid weight.");
      return;
    }

    setWeightHistory(prev => [...prev, value]);
    alert("Weight record added successfully!");
  }

  function askAssistant() {
    const q = question.toLowerCase().trim();

    if (!q) return;

    if (q.includes("weight loss") || q.includes("lose weight")) {
      setAnswer("For general weight management, focus on balanced meals, regular physical activity, adequate sleep and consistent habits. Avoid extreme diets.");
    } else if (q.includes("muscle") || q.includes("strength")) {
      setAnswer("Strength training, sufficient protein, progressive exercise and recovery are important parts of muscle development.");
    } else if (q.includes("water") || q.includes("hydration")) {
      setAnswer("Drink water regularly throughout the day. Your hydration needs depend on activity, climate and individual factors.");
    } else if (q.includes("bmi")) {
      setAnswer("BMI is calculated by dividing weight in kilograms by height in metres squared. It is a screening measure, not a complete assessment of health.");
    } else if (q.includes("workout") || q.includes("exercise")) {
      setAnswer("A balanced fitness routine can include cardio, strength training and flexibility exercises. Start at a comfortable level and progress gradually.");
    } else if (q.includes("food") || q.includes("nutrition") || q.includes("protein")) {
      setAnswer("Include a variety of vegetables, fruits, whole grains and protein sources such as dal, beans, paneer, eggs or lean meats.");
    } else {
      setAnswer("I can help with general questions about workouts, nutrition, hydration, BMI and fitness goals. Try asking about one of these topics.");
    }
  }

  function Dashboard() {
    return (
      <>
        <section className="hero">
          <p>YOUR FITNESS JOURNEY</p>
          <h2>Build a stronger, healthier you.</h2>
          <p>Track your activity and stay consistent every day.</p>
        </section>

        <h2 className="section-title">Today's Overview</h2>

        <section className="stats">
          <div className="card">
            <p>Calories Burned</p>
            <h2>420 kcal</h2>
            <small>Sample activity</small>
          </div>
          <div className="card">
            <p>Workout Time</p>
            <h2>45 min</h2>
            <small>Sample activity</small>
          </div>
          <div className="card">
            <p>Water Intake</p>
            <h2>1.5 L</h2>
            <small>Sample hydration</small>
          </div>
          <div className="card">
            <p>Current Weight</p>
            <h2>{currentWeight} kg</h2>
            <small>Latest entry</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="card">
            <h3>Today's Workout</h3>
            <div className="workout">
              <span>🏃</span>
              <div><b>Cardio Training</b><p>20 minutes</p></div>
            </div>
            <div className="workout">
              <span>💪</span>
              <div><b>Strength Training</b><p>15 minutes</p></div>
            </div>
            <div className="workout">
              <span>🧘</span>
              <div><b>Stretching</b><p>10 minutes</p></div>
            </div>
          </div>

          <div className="card">
            <h3>Fitness Goals</h3>
            <p>Weekly workout target</p>
            <h2>{completedWorkouts} / 5 days</h2>
            <div className="progress">
              <div style={{
                width: `${Math.min(completedWorkouts / 5 * 100, 100)}%`
              }}></div>
            </div>
            <button
              className="secondary-btn"
              onClick={() => setCompletedWorkouts(v => Math.min(v + 1, 5))}
            >
              + Log Completed Workout
            </button>
          </div>
        </section>
      </>
    );
  }

  function WorkoutPlanner() {
    return (
      <div className="module">
        <div className="module-heading">
          <h2>Create Your Workout Plan</h2>
          <p>Get a workout schedule based on your fitness preferences.</p>
        </div>

        <div className="card form-card">
          <label>Fitness Goal</label>
          <select value={goal} onChange={e => setGoal(e.target.value)}>
            <option>Weight Loss</option>
            <option>Muscle Gain</option>
            <option>General Fitness</option>
          </select>

          <label>Experience Level</label>
          <select value={level} onChange={e => setLevel(e.target.value)}>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          <label>Workout Days Per Week</label>
          <select value={days} onChange={e => setDays(e.target.value)}>
            <option value="3">3 Days</option>
            <option value="4">4 Days</option>
            <option value="5">5 Days</option>
            <option value="6">6 Days</option>
          </select>

          <button className="primary-btn" onClick={generateWorkout}>
            Generate Workout Plan
          </button>
        </div>

        {plan.length > 0 && (
          <div className="generated-plan">
            <h2>Your Workout Schedule</h2>
            <p>{goal} · {level} · {days} days per week</p>
            <div className="plan-grid">
              {plan.map(day => (
                <div className="card plan-card" key={day.day}>
                  <h3>{day.day}</h3>
                  {day.exercises.map((exercise, i) => (
                    <div className="exercise" key={i}>
                      <b>{exercise[1]}</b>
                      <p>{exercise[0]}</p>
                      <small>{exercise[2]}</small>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  function BMICalculator() {
    return (
      <div className="module">
        <div className="module-heading">
          <h2>BMI & Calorie Calculator</h2>
          <p>Enter your details to calculate estimated fitness metrics.</p>
        </div>

        <div className="card form-card">
          <label>Age</label>
          <input
            type="number"
            value={age}
            onChange={e => setAge(e.target.value)}
            placeholder="Enter age"
          />

          <label>Gender (for BMR estimate)</label>
          <select value={gender} onChange={e => setGender(e.target.value)}>
            <option>Male</option>
            <option>Female</option>
          </select>

          <label>Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={e => setHeight(e.target.value)}
            placeholder="Example: 180"
          />

          <label>Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={e => setWeight(e.target.value)}
            placeholder="Example: 77"
          />

          <button className="primary-btn" onClick={calculateBMI}>
            Calculate
          </button>
        </div>

        {bmiResult && (
          <div className="card result-card">
            <h3>Your Results</h3>
            <div className="result-grid">
              <div><p>BMI</p><h2>{bmiResult.bmi}</h2></div>
              <div><p>BMI Category</p><h2>{bmiResult.category}</h2></div>
              <div><p>Estimated Daily Calories</p><h2>{bmiResult.calories} kcal</h2></div>
            </div>
            <small>
              Calorie estimate uses a general activity multiplier.
              BMI and calorie estimates are not medical assessments
              or personalized prescriptions.
            </small>
          </div>
        )}
      </div>
    );
  }

  function NutritionPlanner() {
    return (
      <div className="module">
        <div className="module-heading">
          <h2>Nutrition Planner</h2>
          <p>Explore sample meal suggestions based on your preferences.</p>
        </div>

        <div className="card form-card">
          <label>Diet Preference</label>
          <select value={diet} onChange={e => setDiet(e.target.value)}>
            <option>Vegetarian</option>
            <option>Non-Vegetarian</option>
          </select>

          <label>Fitness Goal</label>
          <select
            value={nutritionGoal}
            onChange={e => setNutritionGoal(e.target.value)}
          >
            <option>Weight Loss</option>
            <option>Muscle Gain</option>
            <option>General Fitness</option>
          </select>

          <button className="primary-btn" onClick={generateMeals}>
            Generate Meal Suggestions
          </button>
        </div>

        {meals.length > 0 && (
          <div className="card meal-card">
            <h3>{diet} · {nutritionGoal}</h3>
            {meals.map((meal, i) => (
              <div className="meal" key={i}>
                <span>{["🍳", "🥗", "🍎", "🍲"][i]}</span>
                <div><b>{meal[0]}</b><p>{meal[1]}</p></div>
              </div>
            ))}
            <small>
              These are sample meal ideas, not a prescribed diet.
              Adjust portions and ingredients to your needs.
            </small>
          </div>
        )}
      </div>
    );
  }

  function ProgressTracker() {
    return (
      <div className="module">
        <div className="module-heading">
          <h2>Your Fitness Progress</h2>
          <p>Record your weight and monitor your goal.</p>
        </div>

        <div className="stats">
          <div className="card">
            <p>Current Weight</p>
            <h2>{currentWeight} kg</h2>
          </div>
          <div className="card">
            <p>Target Weight</p>
            <h2>{targetWeight} kg</h2>
          </div>
          <div className="card">
            <p>Weight Records</p>
            <h2>{weightHistory.length}</h2>
          </div>
          <div className="card">
            <p>Completed Workouts</p>
            <h2>{completedWorkouts}</h2>
          </div>
        </div>

        <div className="card form-card">
          <h3>Update Weight</h3>
          <label>Current Weight (kg)</label>
          <input
            type="number"
            value={currentWeight}
            onChange={e => setCurrentWeight(e.target.value)}
          />

          <label>Target Weight (kg)</label>
          <input
            type="number"
            value={targetWeight}
            onChange={e => setTargetWeight(Number(e.target.value))}
          />

          <button className="primary-btn" onClick={updateWeight}>
            Save Weight Record
          </button>
        </div>

        <div className="card history-card">
          <h3>Weight History</h3>
          {weightHistory.map((value, i) => (
            <div className="history-row" key={i}>
              <span>Record {i + 1}</span>
              <b>{value} kg</b>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function FitnessAssistant() {
    return (
      <div className="module">
        <div className="module-heading">
          <h2>Fitness Assistant</h2>
          <p>Ask general questions about fitness, exercise and nutrition.</p>
        </div>

        <div className="card assistant-card">
          <div className="assistant-icon">🤖</div>
          <h3>How can I help you today?</h3>
          <p>
            Try asking about workouts, weight loss, muscle building,
            BMI or nutrition.
          </p>

          <div className="question-examples">
            {[
              "How can I lose weight?",
              "Suggest a workout",
              "What is BMI?",
              "How can I build muscle?"
            ].map(q => (
              <button
                key={q}
                className="suggestion"
                onClick={() => setQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <label>Ask your question</label>

          <textarea
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="Type your fitness question..."
            rows={5}
            style={{
              width: "100%",
              minHeight: "120px",
              resize: "vertical"
            }}
          />

          <button
            className="primary-btn"
            onClick={askAssistant}
            disabled={!question.trim()}
          >
            Ask Assistant
          </button>

          {answer && (
            <div className="answer">
              <b>Assistant Response</b>
              <p>{answer}</p>
            </div>
          )}

          <small>
            This assistant uses predefined rules and responses.
            It does not use a trained AI model or provide medical advice.
          </small>
        </div>
      </div>
    );
  }

  // FIX: Render page functions directly instead of creating
  // new component types on every App render.

  const pages = {
    Dashboard: Dashboard(),
    "Workout Planner": WorkoutPlanner(),
    "BMI Calculator": BMICalculator(),
    "Nutrition Planner": NutritionPlanner(),
    "Progress Tracker": ProgressTracker(),
    "Fitness Assistant": FitnessAssistant()
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>FitTrack<span> AI</span></h2>
        <p className="side-label">MENU</p>

        {menu.map(item => (
          <button
            key={item}
            className={active === item ? "nav active" : "nav"}
            onClick={() => setActive(item)}
          >
            {item}
          </button>
        ))}

        <p className="side-footer">Smart Fitness Management</p>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>{active}</h1>
            <p>
              Welcome back! Keep working towards your fitness goals.
            </p>
          </div>
          <div className="profile">FT</div>
        </header>

        {pages[active]}
      </main>
    </div>
  );
}

export default App;
