import { useQuery } from "@tanstack/react-query";
import { api, type Course } from "@shared/routes";

export function useCourses() {
  return useQuery({
    queryKey: [api.courses.list.path],
    queryFn: async () => {
      const res = await fetch(api.courses.list.path);
      if (!res.ok) throw new Error("Failed to fetch courses");
      const data = await res.json();
      return api.courses.list.responses[200].parse(data);
    },
  });
}

export function useCourse(id: number | null) {
  return useQuery({
    queryKey: [api.courses.get.path, id],
    enabled: !!id,
    queryFn: async () => {
      if (!id) return null;
      // Manually build URL since helper might not be available in scope, 
      // or use the one from shared/routes if imported.
      // Assuming straightforward fetch here for simplicity with the pattern.
      const url = api.courses.get.path.replace(":id", id.toString());
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch course");
      const data = await res.json();
      return api.courses.get.responses[200].parse(data);
    },
  });
}
