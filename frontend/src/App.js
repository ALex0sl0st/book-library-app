import "./App.css";
import BookForm from "./components/BookForm/BookForm";
import BookFilters from "./components/BookFilters/BookFilters";
import BookList from "./components/BookList/BookList";
import Error from "./components/Error/Error";

function App() {
  return (
    <div className="app">
      <header className="headerApp">
        <h1>Book library App</h1>
      </header>
      <main>
        <div className="mainAppBlock">
          <div className="left-app-panel">
            <BookForm />
          </div>

          <div className="right-app-panel">
            <BookFilters />
            <BookList />
          </div>
        </div>
      </main>
      <Error />
    </div>
  );
}

export default App;
