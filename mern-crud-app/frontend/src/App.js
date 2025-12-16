import React from 'react';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

function App() {
  return (
    <div className="App">
      <h1>MERN CRUD Application</h1>
      <ItemForm />
      <ItemList />
    </div>
  );
}

export default App;