import PageHeader from "./components/headers";
import Login from "./pages/login";

const App = () => {
  return <div className="app-container">
    <div className="app-content">
      <PageHeader />
      <Login />
    </div>
  </div>
}
export default App;