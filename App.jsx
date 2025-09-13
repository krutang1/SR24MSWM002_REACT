import React from 'react';
import { TodoApp } from './features/todo/TodoApp';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="w-100" style={{ maxWidth: '900px' }}>
        <h1 className="text-center mb-4 fw-bold display-5">📝 Krutang Todo App</h1>
        <TodoApp />
      </div>
    </div>
  );
}

export default App;
