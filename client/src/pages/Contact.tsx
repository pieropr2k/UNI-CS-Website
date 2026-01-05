import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useContactForm } from "@/hooks/use-contact";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Send, MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  const { mutate, isPending } = useContactForm();
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(data: InsertMessage) {
    mutate(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-grow py-12 lg:py-24">
        <div className="container px-4 mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            {/* Contact Info Side */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-display font-bold text-foreground mb-4">Contáctanos</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  ¿Tienes dudas sobre la carrera o el proceso de admisión? Estamos aquí para ayudarte a construir tu futuro en tecnología.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="p-6 flex items-start space-x-4 border-none shadow-md bg-white">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Ubicación</h3>
                    <p className="text-muted-foreground text-sm">
                      Av. Túpac Amaru 210, Rímac<br />
                      Pabellón de la Facultad de Ciencias
                    </p>
                  </div>
                </Card>

                <Card className="p-6 flex items-start space-x-4 border-none shadow-md bg-white">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground text-sm">
                      cc@uni.edu.pe<br />
                      admision.fc@uni.edu.pe
                    </p>
                  </div>
                </Card>

                <Card className="p-6 flex items-start space-x-4 border-none shadow-md bg-white">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Teléfono</h3>
                    <p className="text-muted-foreground text-sm">
                      (01) 481-1000<br />
                      Anexo 1234
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Form Side */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-border/50">
              <h2 className="text-2xl font-display font-bold mb-6 text-primary">Envíanos un mensaje</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nombre Completo</FormLabel>
                        <FormControl>
                          <Input placeholder="Juan Pérez" className="h-12 bg-muted/20" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Correo Electrónico</FormLabel>
                        <FormControl>
                          <Input placeholder="juan@ejemplo.com" type="email" className="h-12 bg-muted/20" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Asunto</FormLabel>
                        <FormControl>
                          <Input placeholder="Consulta sobre admisión" className="h-12 bg-muted/20" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mensaje</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="¿Cómo podemos ayudarte?" 
                            className="min-h-[140px] resize-none bg-muted/20" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90"
                    disabled={isPending}
                  >
                    {isPending ? (
                      <span className="flex items-center gap-2">Enviando...</span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" /> Enviar Mensaje
                      </span>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
