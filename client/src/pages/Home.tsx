import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Brain, Code2, Globe, Cpu } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "Inteligencia Artificial",
      desc: "Desarrolla modelos avanzados de aprendizaje automático y sistemas inteligentes."
    },
    {
      icon: <Code2 className="w-8 h-8 text-primary" />,
      title: "Ingeniería de Software",
      desc: "Diseña arquitecturas robustas y escalables para aplicaciones de impacto global."
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Ciencia de Datos",
      desc: "Transforma datos complejos en conocimiento accionable para la toma de decisiones."
    },
    {
      icon: <Cpu className="w-8 h-8 text-primary" />,
      title: "Algoritmos y Complejidad",
      desc: "Domina los fundamentos matemáticos que hacen posible la computación moderna."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 sm:py-32 hero-gradient">
          <div className="container px-4 mx-auto relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6 border border-accent/20">
                  Facultad de Ciencias UNI
                </span>
                <h1 className="text-4xl sm:text-6xl font-display font-bold text-foreground tracking-tight mb-6 leading-tight">
                  El futuro de la tecnología <br/>
                  <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    se construye aquí
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
                  Computer Science no es solo programar. Es la ciencia detrás de la resolución de problemas, la inteligencia artificial y la arquitectura de sistemas que definen nuestra era digital.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/malla">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 text-lg shadow-lg shadow-primary/25">
                      Explorar Malla Curricular
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link href="/contacto">
                    <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-lg border-2">
                      Contáctanos
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Abstract background shapes */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl -z-10" />
        </section>

        {/* Comparison Section */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                {/* Unsplash image with descriptive comment */}
                {/* coding laptop workspace modern office */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=800&q=80" 
                    alt="Estudiantes trabajando en proyectos de software"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                    <p className="text-white font-medium text-lg">Innovación desde las aulas de la UNI</p>
                  </div>
                </div>
              </div>
              
              <div className="order-1 md:order-2 space-y-8">
                <div>
                  <h2 className="text-3xl font-display font-bold mb-4 text-foreground">¿Por qué Computer Science?</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    A diferencia de la ingeniería de sistemas o industrial, la Ciencia de la Computación se enfoca en los fundamentos matemáticos y teóricos que permiten crear nueva tecnología, no solo administrarla.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {features.map((feature, idx) => (
                    <Card key={idx} className="border-none shadow-md bg-secondary/30 hover:bg-secondary/50 transition-colors duration-300">
                      <CardContent className="p-6">
                        <div className="mb-4 bg-white w-12 h-12 rounded-lg flex items-center justify-center shadow-sm">
                          {feature.icon}
                        </div>
                        <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.desc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-foreground text-white">
          <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">¿Listo para construir el futuro?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
              Únete a la comunidad de innovadores más grande del país en la Universidad Nacional de Ingeniería.
            </p>
            <Link href="/contacto">
              <Button size="lg" className="bg-white text-foreground hover:bg-gray-100 rounded-full px-10 h-14 text-lg font-bold">
                Postula Ahora
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
