import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import BasicForm from "./components/BasicForm";

const App = () => {
  return (
    <div data-theme="forest">
<Routes>
  <Route path="/" element={<BasicForm />} />
  <Route path="/home" element={<HomePage />} />
  <Route path="/create" element={<CreatePage />} />
  <Route path="/note/:id" element={<NoteDetailPage />} />
  
</Routes>

    </div>
  )
}

export default App