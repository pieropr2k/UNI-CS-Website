import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-display text-primary">Computer Science UNI</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Formando líderes en ciencia de la computación, impulsando la innovación y el desarrollo tecnológico del Perú.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Inicio</Link></li>
              <li><Link href="/malla" className="hover:text-primary transition-colors">Malla Curricular</Link></li>
              <li><Link href="/contacto" className="hover:text-primary transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Biblioteca Virtual</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Aula Virtual</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Bolsa de Trabajo</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Contacto</h4>
            <address className="text-sm text-muted-foreground not-italic space-y-2">
              <p>Av. Túpac Amaru 210, Rímac</p>
              <p>Lima, Perú</p>
              <p>Email: cc@uni.edu.pe</p>
            </address>
          </div>
        </div>
        <div className="mt-12 border-t pt-8">
          <p className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Universidad Nacional de Ingeniería. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
