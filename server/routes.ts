import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { courses } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.courses.list.path, async (req, res) => {
    const coursesList = await storage.getCourses();
    res.json(coursesList);
  });

  app.get(api.courses.get.path, async (req, res) => {
    const course = await storage.getCourse(Number(req.params.id));
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  });

  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingCourses = await storage.getCourses();
  if (existingCourses.length === 0) {
    const initialCourses = [
      // Ciclo 1
      { code: "CS101", name: "Introducción a la Ciencia de la Computación", cycle: 1, credits: 4, description: "Fundamentos de la computación, pensamiento computacional y algoritmos básicos.", category: "Obligatorio" },
      { code: "MA100", name: "Matemática I", cycle: 1, credits: 5, description: "Cálculo diferencial e integral de una variable.", category: "Obligatorio" },
      { code: "CS102", name: "Programación Orientada a Objetos I", cycle: 1, credits: 4, description: "Introducción a la POO usando C++.", category: "Obligatorio" },
      
      // Ciclo 2
      { code: "CS103", name: "Programación Orientada a Objetos II", cycle: 2, credits: 4, description: "Patrones de diseño y programación avanzada.", category: "Obligatorio" },
      { code: "MA101", name: "Matemática II", cycle: 2, credits: 5, description: "Cálculo multivariable.", category: "Obligatorio" },
      { code: "CS210", name: "Algoritmos y Estructuras de Datos", cycle: 2, credits: 4, description: "Estructuras lineales y no lineales, análisis de complejidad.", category: "Obligatorio" },

      // Ciclo 3
      { code: "CS211", name: "Teoría de la Computación", cycle: 3, credits: 4, description: "Autómatas, lenguajes formales y computabilidad.", category: "Obligatorio" },
      { code: "CS220", name: "Arquitectura de Computadores", cycle: 3, credits: 4, description: "Organización del hardware, set de instrucciones, memoria.", category: "Obligatorio" },

      // Ciclo 4
      { code: "CS270", name: "Base de Datos I", cycle: 4, credits: 4, description: "Modelado de datos, SQL, diseño relacional.", category: "Obligatorio" },
      
      // Ciclo 5
      { code: "CS290", name: "Ingeniería de Software I", cycle: 5, credits: 4, description: "Ciclo de vida del software, metodologías ágiles.", category: "Obligatorio" },

      // Ciclo 6
      { code: "CS340", name: "Compiladores", cycle: 6, credits: 4, description: "Análisis léxico, sintáctico y semántico.", category: "Obligatorio" },
      
      // Ciclo 7
      { code: "CS310", name: "Algoritmos Avanzados", cycle: 7, credits: 4, description: "Algoritmos gráficos, programación dinámica avanzada.", category: "Obligatorio" },

      // Ciclo 8
      { code: "CS360", name: "Inteligencia Artificial", cycle: 8, credits: 4, description: "Búsqueda, lógica difusa, machine learning básico.", category: "Obligatorio" },

      // Ciclo 9
      { code: "CS401", name: "Proyecto de Tesis I", cycle: 9, credits: 5, description: "Investigación y propuesta de tesis.", category: "Obligatorio" },

      // Ciclo 10
      { code: "CS402", name: "Proyecto de Tesis II", cycle: 10, credits: 5, description: "Desarrollo y defensa de tesis.", category: "Obligatorio" },
    ];

    await db.insert(courses).values(initialCourses);
    console.log("Database seeded with courses");
  }
}
