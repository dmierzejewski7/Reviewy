import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import AddReview from "./pages/AddReview";
import EditReview from "./pages/EditReview";
import Header from "./components/Header";

function App() {
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen w-full bg-[url('/background.jpeg')] bg-[length:200px_200px] p-10">
      <Header query={query} setQuery={setQuery} />
      <Routes>
        <Route path="/" element={<Home query={query} />}></Route>
        <Route path="/AddReview" element={<AddReview />}></Route>
        <Route path="/:review_id/EditReview" element={<EditReview />}></Route>
      </Routes>
    </div>
  );
}

export default App;
