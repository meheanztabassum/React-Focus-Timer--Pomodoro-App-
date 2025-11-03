
function TimerDisplay({minutes, seconds}) {

  const formatTime = (num) => (num <10 ? "0" + num : num);

  return (
    <div className='bg-black bg-opacity-20 rounded-xl px-12 py-8 shadow-inner'>
      <h2 className='text-6xl font-mono tracking-widest text-white drop-shadow-lg'>
      {formatTime(minutes)} : {formatTime(seconds)}
      </h2>
    </div>
  )
}

export default TimerDisplay