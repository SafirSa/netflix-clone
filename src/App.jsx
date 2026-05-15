import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import { auth, db } from './firebase'
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Profile from './pages/Profile/Profile'
import Register from './pages/Register/Register'

const MY_LIST_STORAGE_KEY = 'netflixCloneMyList'

function getMyListStorageKey(userId) {
  return `${MY_LIST_STORAGE_KEY}_${userId}`
}

function App() {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [myList, setMyList] = useState([])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setAuthLoading(false)
      if (!currentUser) {
        setMyList([])
      }
    })

    return unsubscribe
  }, [])

  useEffect(() => {
    if (!user) {
      return
    }

    async function loadMyList() {
      try {
        const myListCollection = collection(db, 'users', user.uid, 'myList')
        const snapshot = await getDocs(myListCollection)
        const savedMovies = snapshot.docs.map((movieDoc) => movieDoc.data())

        setMyList(savedMovies)
        localStorage.setItem(getMyListStorageKey(user.uid), JSON.stringify(savedMovies))
      } catch {
        // localStorage is only a fallback if Firestore cannot load.
        const savedMovies = localStorage.getItem(getMyListStorageKey(user.uid))
        setMyList(savedMovies ? JSON.parse(savedMovies) : [])
      }
    }

    loadMyList()
  }, [user])

  useEffect(() => {
    if (!user) {
      return
    }

    // Keep a browser fallback copy, but Firestore is the main source.
    localStorage.setItem(getMyListStorageKey(user.uid), JSON.stringify(myList))
  }, [myList, user])

  async function addToMyList(movieToAdd) {
    if (!user) {
      return
    }

    const movieAlreadySaved = myList.some((movie) => movie.id === movieToAdd.id)

    if (!movieAlreadySaved) {
      const movieRef = doc(db, 'users', user.uid, 'myList', String(movieToAdd.id))

      await setDoc(movieRef, movieToAdd)
      setMyList([...myList, movieToAdd])
    }
  }

  async function removeFromMyList(movieToRemove) {
    if (!user) {
      return
    }

    const movieRef = doc(db, 'users', user.uid, 'myList', String(movieToRemove.id))
    const updatedList = myList.filter((movie) => movie.id !== movieToRemove.id)

    await deleteDoc(movieRef)
    setMyList(updatedList)
  }

  async function handleLogout() {
    await signOut(auth)
    setMyList([])
  }

  if (authLoading) {
    return (
      <main className="app">
        <p>Checking authentication...</p>
      </main>
    )
  }

  const protectedHome = user ? (
    <Home
      myList={myList}
      onAddToMyList={addToMyList}
      onRemoveFromMyList={removeFromMyList}
      onLogout={handleLogout}
    />
  ) : (
    <Navigate to="/login" replace />
  )

  const protectedProfile = user ? (
    <div className="app">
      <Navbar onLogout={handleLogout} />
      <Profile user={user} myListCount={myList.length} onLogout={handleLogout} />
    </div>
  ) : (
    <Navigate to="/login" replace />
  )

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={protectedHome} />
        <Route path="/profile" element={protectedProfile} />
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />
        <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
