import React from 'react';

const Counter = ({ 
  count, 
  onIncrement, 
  onDecrement, 
  inputValue, 
  onInputChange, 
  onSetValue 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md w-full">
      <h1 className="text-2xl font-bold mb-4">Counter App with Form</h1>
      
      <div className="text-6xl font-bold mb-6">{count}</div>
      
      <div className="space-x-4 mb-6">
        <button
          onClick={onDecrement}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Decrement
        </button>
        <button
          onClick={onIncrement}
          className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Increment
        </button>
      </div>

      <form onSubmit={onSetValue} className="border-t pt-6">
        <h2 className="text-lg font-semibold mb-3">Set Custom Value</h2>
        <div className="flex gap-2">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="Enter a number"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Set
          </button>
        </div>
      </form>
    </div>
  );
};

export default Counter;