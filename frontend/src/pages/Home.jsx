import React, { useState } from 'react';
import Counter from '../components/Counter';

const Home = () => {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const handleSetValue = (e) => {
    e.preventDefault();
    const newValue = parseInt(inputValue);
    if (!isNaN(newValue)) {
      setCount(newValue);
      setInputValue('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <Counter 
        count={count}
        onIncrement={increment}
        onDecrement={decrement}
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSetValue={handleSetValue}
      />
    </div>
  );
};

export default Home;