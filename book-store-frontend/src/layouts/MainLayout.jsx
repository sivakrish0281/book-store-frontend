
import { Outlet } from 'react-router';
import Navbar from '../pages/NavBar';

export default function MainLayout() {

  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <Navbar />

      <main className="mx-auto w-full">
        <Outlet />
      </main>

      <footer className="bg-gray-900 p-4 text-center text-white">
        © 2026 MyApp
      </footer>
    </div>
  );
}
