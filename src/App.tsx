import Header from './components/header';
import { Cards } from './components/group';

import './App.css';

import Pizza_Header from './components/pizza-header';

function App() {
  return (
    <>
      <div className="mx-auto min-w-0 flex flex-col px-6 py-8 gap-5">
        <Header />
        <div className="bg-black/9 h-px"></div>
        <Pizza_Header />
        <Cards />
      </div>
    </>
  );
}

export default App;
