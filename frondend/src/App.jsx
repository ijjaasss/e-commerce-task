import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store";
import "./index.css";
import LoginPage from "./pages/auth/LoginPage";
import { useEffect } from "react";
import { getProfile } from "./store/slice/authSlice";
import RegisterPage from "./pages/auth/RegisterPage";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import Layout from "./components/layout/Layout";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import OrdersPage from "./pages/OrdersPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";




function AppContent() {
  const dispatch=useDispatch()
    const { user } = useSelector((state) => state.auth);

      useEffect(() => {
    if (!user) {
      dispatch(getProfile());
    }
  }, [dispatch, user]);
    
  return (
    <Layout>

   
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/cart" element={
        <ProtectedRoute requiredRole='customer' >
        <CartPage />
        </ProtectedRoute>
        } />
      <Route path="/checkout" element={
        <ProtectedRoute requiredRole='customer' >
        <CheckoutPage />
        </ProtectedRoute>
        }   />
      <Route path="/orders" element={
        <ProtectedRoute requiredRole='customer' >
        <OrdersPage />
        </ProtectedRoute>
        } />
      <Route path="/admin/dashboard" element={
        <ProtectedRoute requiredRole='admin' >
        <AdminDashboard />
        </ProtectedRoute>
        } />
      <Route path="/admin/products" element={
        <ProtectedRoute requiredRole='admin' >
        <AdminProducts />
        </ProtectedRoute>
        } />
      <Route path="/admin/orders" element={
        <ProtectedRoute requiredRole='admin' >
        <AdminOrders />
        </ProtectedRoute>
        } />
    </Routes>
     </Layout>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppContent />
      </Router>
    </Provider>
  );
}

export default App;