import './App.css';
import MovieList from './MovieList';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Navbar';
import { useState, useEffect } from 'react';


function App() {
  const [film, setfilm] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // عند فتح الصفحة، تحقق إذا كان مسجل دخول من قبل
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  // التحقق من الحساب وكلمة المرور
  const handleLogin = () => {
    if (email === "hasenamara2@gmail.com" && password === "Happy1234") {
      setIsLoggedIn(true);
      localStorage.setItem("isLoggedIn", "true"); // حفظ الجلسة
    } else {
      alert("❌ Email ou mot de passe incorrect !");
    }
  };

  // تسجيل الخروج
  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
    localStorage.removeItem("isLoggedIn"); // حذف الجلسة
  };

  // شاشة تسجيل الدخول
  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-200">
        <div className="bg-white p-6 rounded-2xl shadow-xl w-96">
          <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">
            🔐 Connexion film
          </h2>
          <input
            type="email"
            placeholder="Entrez votre email"
            className="border w-full p-2 rounded mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            className="border w-full p-2 rounded mb-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            onClick={handleLogin}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full"
          >
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  // الصفحة الثانية (المحتوى)
  return (
    <div className="App">
      {/* زر تسجيل الخروج */}
      <div className="flex justify-between items-center bg-gray-100 p-4 shadow">
        <h1 className="text-lg font-bold">Hesoré</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>

      {/* الفيديو + Navbar + MovieList */}
      <div className="video-container">
        <iframe
          width="1000"
          height="600"
          title="13th - Full Feature"
          src="https://www.youtube.com/embed/krfcq5pF8u8"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <Navbar setfilm={setfilm} />
      <MovieList film={film} />
      <a
        href="https://poki.com/fr/g/forgotten-hill-the-wardrobe-2"
        className="bes"
      >
        <button>play now</button>
      </a>
      <div className="video-background">
  <video autoPlay muted loop>
    <source src="/videos/bg.mp4" type="video/mp4" />
  </video>
  <div className="content">
    <h1>مرحبا بك!</h1>
  </div>
</div>

  



export default App;
    </div>
  );
}

export default App;
