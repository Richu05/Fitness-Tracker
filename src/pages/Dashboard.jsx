import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Dumbbell, Clock, CheckCircle2 } from "lucide-react"; // using lucide icons
import Navbar from "../components/Navbar";


export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col space-y-4">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <header
        className="relative w-full h-64 flex flex-col justify-center items-center text-center text-white bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold">
            Hi, {user?.email || "Guest"} 👋
          </h2>
          <p className="mt-2 text-lg">Let’s check your activity and progress</p>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 px-4">
        <div className="bg-white shadow rounded-xl py-6 flex flex-col items-center justify-center">
          <CheckCircle2 className="text-blue-500 mb-2" size={28} />
          <p className="text-xl font-medium text-blue-600">12</p>
          <p className="text-gray-600 text-sm">Completed</p>
        </div>
        <div className="bg-white shadow rounded-xl py-6 flex flex-col items-center justify-center">
          <Dumbbell className="text-yellow-500 mb-2" size={28} />
          <p className="text-xl font-medium text-yellow-500">2</p>
          <p className="text-gray-600 text-sm">In Progress</p>
        </div>
        <div className="bg-white shadow rounded-xl py-6 flex flex-col items-center justify-center">
          <Clock className="text-green-500 mb-2" size={28} />
          <p className="text-xl font-medium text-green-500">62</p>
          <p className="text-gray-600 text-sm">Minutes</p>
        </div>
      </div>

      {/* Workout Section */}
<h3 className="px-4 mt-6 text-lg font-bold">Discover new workouts</h3>
<div className="flex space-x-4 overflow-x-auto px-4 mt-3 pb-2">
  <WorkoutCard
    title="Cardio"
    details="10 Exercises • 50 mins"
    color="bg-orange-400"
    img="https://cdn-icons-png.flaticon.com/512/2972/2972079.png"
  />
  <WorkoutCard
    title="Arms"
    details="6 Exercises • 35 mins"
    color="bg-blue-400"
    img="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
  />
  <WorkoutCard
    title="Legs"
    details="8 Exercises • 40 mins"
    color="bg-green-400"
    img="https://cdn-icons-png.flaticon.com/512/616/616408.png"
  />
  <WorkoutCard
    title="Yoga"
    details="12 Poses • 30 mins"
    color="bg-purple-400"
    img="https://cdn-icons-png.flaticon.com/512/2906/2906274.png"
  />
  <WorkoutCard
    title="Strength"
    details="5 Exercises • 45 mins"
    color="bg-red-400"
    img="https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
  />
  <WorkoutCard
    title="HIIT"
    details="7 Rounds • 25 mins"
    color="bg-pink-400"
    img="https://cdn-icons-png.flaticon.com/512/1048/1048953.png"
  />
  <WorkoutCard
    title="Core"
    details="9 Exercises • 30 mins"
    color="bg-yellow-400"
    img="https://cdn-icons-png.flaticon.com/512/2332/2332202.png"
  />
  <WorkoutCard
    title="Pilates"
    details="6 Exercises • 40 mins"
    color="bg-teal-400"
    img="https://cdn-icons-png.flaticon.com/512/3076/3076404.png"
  />
  <WorkoutCard
    title="Dance"
    details="10 Routines • 45 mins"
    color="bg-indigo-400"
    img="https://cdn-icons-png.flaticon.com/512/2966/2966486.png"
  />
  {/* Explore More */}
  <div className="flex flex-col items-center justify-center bg-gray-200 text-gray-800 rounded-2xl w-32 h-36 shrink-0 shadow-md cursor-pointer hover:scale-105 transition">
    <span className="text-lg font-semibold">+ Explore</span>
  </div>
</div>


      {/* Progress Card */}
      <div className="bg-white rounded-xl shadow p-4 m-4">
        <p className="font-bold">Keep the progress!</p>
        <p className="text-gray-600 text-sm">
          You are more successful than 86% users.
        </p>
      </div>

      {/* Spacer */}
      <div className="flex-grow"></div>
    
    </div>
  );
}

// Reusable Workout Card Component
function WorkoutCard({ title, details, color, img }) {
  return (
    <div className={`${color} text-white rounded-xl p-4 flex-shrink-0 w-48 shadow-md hover:scale-105 transition-transform`}>
      <div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-sm">{details}</p>
      </div>
      <img src={img} alt={title} className="w-16 h-16 mt-3 ml-auto" />
    </div>
  );
}
