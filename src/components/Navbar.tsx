import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b p-4">
      <div className="flex gap-6">
        <Link href="/">Inicio</Link>
        <Link href="/login">Login</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/routines">Rutinas</Link>
        <Link href="/exercises">Ejercicios</Link>
        <Link href="/progress">Progreso</Link>
      </div>
    </nav>
  );
}
