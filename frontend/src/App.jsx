import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import Home from './pages/Home'
import AddReview from './pages/AddReview'
import EditReview from './pages/EditReview'
import Header from './components/Header'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path = "/" element = {< Home /> }></Route>
        <Route path = "/AddReview" element = {< AddReview /> }></Route>
        <Route path = "/:review_id/EditReview" element = {< EditReview /> }></Route>
      </Routes>
    </>
  )
}

export default App
