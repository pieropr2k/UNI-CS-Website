import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCourses } from "@/hooks/use-courses";
import { CourseModal } from "@/components/CourseModal";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Book, AlertCircle } from "lucide-react";
import type { Course } from "@shared/schema";

export default function Curriculum() {
  const { data: courses, isLoading, error } = useCourses();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Group courses by cycle
  const coursesByCycle = courses?.reduce((acc, course) => {
    const cycle = course.cycle;
    if (!acc[cycle]) acc[cycle] = [];
    acc[cycle].push(course);
    return acc;
  }, {} as Record<number, Course[]>);

  const cycles = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl font-display font-bold mb-4 text-primary">Malla Curricular</h1>
          <p className="text-muted-foreground text-lg">
            Explora nuestro plan de estudios diseñado para formar expertos en tecnología y ciencia computacional.
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-12 w-full max-w-3xl mx-auto rounded-lg" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-48 rounded-xl" />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-red-50 rounded-2xl border border-red-100">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-red-700">Error al cargar cursos</h3>
            <p className="text-red-600">Por favor intenta recargar la página más tarde.</p>
          </div>
        ) : (
          <Tabs defaultValue="1" className="w-full">
            <div className="flex justify-center mb-8">
              <ScrollArea className="w-full max-w-4xl whitespace-nowrap rounded-lg border p-1">
                <TabsList className="flex w-full bg-transparent p-0 gap-1 h-auto">
                  {cycles.map((cycle) => (
                    <TabsTrigger
                      key={cycle}
                      value={cycle.toString()}
                      className="px-6 py-2.5 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium transition-all"
                    >
                      Ciclo {cycle}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </div>

            {cycles.map((cycle) => (
              <TabsContent key={cycle} value={cycle.toString()} className="mt-0 focus-visible:outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {coursesByCycle?.[cycle]?.map((course) => (
                    <Card
                      key={course.id}
                      className="group cursor-pointer hover:shadow-xl hover:border-primary/30 transition-all duration-300 border-border/60 bg-white"
                      onClick={() => setSelectedCourse(course)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant="outline" className="font-mono text-xs bg-muted/50">
                            {course.code}
                          </Badge>
                          <Badge variant="secondary" className="bg-primary/5 text-primary hover:bg-primary/10">
                            {course.credits} Cr.
                          </Badge>
                        </div>
                        <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors line-clamp-2 min-h-[3.5rem] flex items-center">
                          {course.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                          {course.description}
                        </p>
                        <div className="flex items-center text-xs font-medium text-primary/80 group-hover:text-primary group-hover:underline decoration-primary/30 underline-offset-4 transition-all">
                          <Book className="w-3.5 h-3.5 mr-1.5" />
                          Ver detalles
                        </div>
                      </CardContent>
                    </Card>
                  )) || (
                    <div className="col-span-full py-20 text-center text-muted-foreground bg-muted/30 rounded-2xl border border-dashed">
                      No hay cursos registrados para este ciclo aún.
                    </div>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </main>

      <CourseModal
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />

      <Footer />
    </div>
  );
}
