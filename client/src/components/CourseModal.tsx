import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Code, GraduationCap } from "lucide-react";
import type { Course } from "@shared/schema";

interface CourseModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CourseModal({ course, isOpen, onClose }: CourseModalProps) {
  if (!course) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge variant="outline" className="mb-2 text-primary border-primary/20 bg-primary/5">
                {course.code}
              </Badge>
              <DialogTitle className="text-2xl font-display font-bold text-foreground">
                {course.name}
              </DialogTitle>
            </div>
            <div className="text-center bg-muted px-3 py-1 rounded-lg">
              <span className="block text-xs uppercase text-muted-foreground font-bold">Ciclo</span>
              <span className="text-xl font-bold text-primary">{course.cycle}</span>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <DialogDescription className="text-base text-foreground/80 leading-relaxed">
            {course.description}
          </DialogDescription>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="p-2 bg-white rounded-md shadow-sm text-primary">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Créditos</p>
                <p className="font-semibold">{course.credits} Créditos</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="p-2 bg-white rounded-md shadow-sm text-primary">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Categoría</p>
                <p className="font-semibold">{course.category}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-end pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cerrar
          </Button>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <BookOpen className="w-4 h-4" />
            Ver Recursos
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
