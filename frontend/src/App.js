import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Login from './Pages/Login';
import Register from './Pages/Register';
import AdminDashboard from './Pages/Admin/AdminDashboard';
import UserDashboard from './Pages/User/UserDashboard';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2874f0', // Flipkart blue
    },
    secondary: {
      main: '#ff9f00', // Flipkart yellow
    },
    success: {
      main: '#27ae60',
    },
    background: {
      default: '#f1f3f6',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/admin/*" element={<AdminDashboard/>}/>
          <Route path="/user/*" element={<UserDashboard/>}/>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;