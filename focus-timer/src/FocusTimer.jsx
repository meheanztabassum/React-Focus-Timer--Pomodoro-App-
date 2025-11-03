import {useEffect, useState} from 'react'
import TimerDisplay from './TimerDisplay.jsx'

function FocusTimer() {

  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("focus");

  useEffect(() => {
    const savedMinutes = localStorage.getItem("focusTimerMinutes");
    if(savedMinutes) setMinutes(Number(savedMinutes));
  }, []);

  useEffect(() => {
    localStorage.setItem("FocusTimerMinutes", minutes);
  }, [minutes]);

  useEffect(() => {
    let timer;
    if(isRunning) {
      timer = setInterval(() => {
        if(seconds > 0){
          setSeconds(seconds - 1);
        } else if(minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          handleSessionEnd();
        }
      }, 1000)
    }
    return () => clearInterval(timer);
  }, [isRunning, seconds, minutes]);

  
  const handleSessionEnd = () => {
    setIsRunning(false);
    if(mode === "focus") {
      setMode("break");
      setMinutes(5);
      setSeconds(0);
    }
  };
 
  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => {
    setIsRunning(false);
    setMinutes(mode === "focus" ? 25 : 5);
    setSeconds(0);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center px-6 py-10 transition-all duration-500 ${
        mode === "focus"
          ? "bg-gradient-to-br from-slate-900 to-slate-700 text-white"
          : "bg-gradient-to-br from-emerald-900 to-emerald-700 text-white"
      }`}>

      <h1 className='text-4xl font-bold tracking-wide mb-6 uppercase'>
        {mode === "focus" ? "🧠 Focus Mode" : "☕ Break Mode"}
      </h1>

      <TimerDisplay minutes={minutes} seconds={seconds} />

      <div className='mt-8 flex gap-4' >
        <button onClick={toggleTimer} className='px-6 py-3 bg-white text-gray-900 font-semibold rounded-lg shadow-md hover:bg-gray-200 transition'>
          {isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={resetTimer} className={`px-6 py-3 rounded-lg font-semibold transition duration-300 border ${
         mode === "focus"
      ? "bg-slate-800 text-white border-slate-600 hover:bg-slate-700"
      : "bg-emerald-800 text-white border-emerald-600 hover:bg-emerald-700"}`}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default FocusTimer