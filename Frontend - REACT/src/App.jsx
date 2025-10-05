// import "bootstrap/dist/css/bootstrap.min.css";
// import "./assets/css/style.css";
import Landing_Page from "./pages/Landing_Page";
import Registration_Page from "./pages/Registration_Page";
import Login_Page from "./pages/Login_Page";
import Home_Page from "./pages/Home_Page";
import AuthProvider from "./context/AuthProvider";
import ThemeProvider from "./context/ThemeProvider";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SnowFall from "./components/SnowFall";
import { useTheme } from "./context/ThemeProvider";

import ProtectedRoute from "./routes/ProtectedRoute";
import CategoryNews from "./pages/Category_News";
import CategorySearch_Page from "./pages/CategorySearch_Page";
import AboutUs_Page from "./pages/AboutUs_Page";
import PrivacyPolicy_Page from "./pages/PrivacyPolicy_Page";
import TermsOfService_Page from "./pages/TermsOfService_Page";
import Support_Page from "./pages/Support_Page";
import CheckByTitle from "./pages/Check_By_Title";
import NewsQuiz from "./pages/News_Quiz";

function AppContent() {
  const { snowEnabled } = useTheme();
  
  return (
    <>
      <SnowFall intensity="medium" enabled={snowEnabled} />
      <Routes>
        <Route path="/" element={<Landing_Page />} />
        <Route path="/register" element={<Registration_Page />} />
        <Route path="/login" element={<Login_Page />} />
        <Route
          path="/home"
          element={
            // <ProtectedRoute>
              <Home_Page />
            // </ProtectedRoute>
          }
        />
        <Route path="/category/:category" element={<CategoryNews />} />
        <Route path="/categorysearch" element={<CategorySearch_Page />} />
        <Route path="/aboutus" element={<AboutUs_Page />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy_Page />} />
        <Route path="/termsofservice" element={<TermsOfService_Page />} />
        <Route path="/support" element={<Support_Page />} />
        <Route path="/checkbytitle" element={<CheckByTitle />} />
        <Route path="/newsquiz" element={<NewsQuiz />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
