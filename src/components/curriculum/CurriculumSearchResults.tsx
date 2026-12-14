import { Check, Circle, Clock3, LockKeyhole, X } from "lucide-react";

import { COURSE_PROGRESS_CONFIG } from "@/config/course-progress";
import { CURRICULUM_COURSES } from "@/data/curriculum";
import { getCourseDisplayStatus } from "@/lib/curriculum-progress";
import type { CurriculumCourse } from "@/types/curriculum";
import type { CurriculumProgress } from "@/types/curriculum-progress";

import styles from "./CurriculumSearchResults.module.css";

interface CurriculumSearchResultsProps {
  courses: readonly CurriculumCourse[];
  progress: CurriculumProgress;
  query: string;
  onClear: () => void;
  onStatusChange: (course: CurriculumCourse) => void;
}

const ICONS = {
  approved: Check,
  available: Circle,
  blocked: LockKeyhole,
  "in-progress": Clock3,
  failed: X,
};

export function CurriculumSearchResults({
  courses,
  progress,
  query,
  onClear,
  onStatusChange,
}: CurriculumSearchResultsProps) {
  if (courses.length === 0) {
    return (
      <div className={styles.empty}>
        <h3>No encontramos «{query.trim()}» en este plan.</h3>
        <p>Prueba con parte del nombre o con el código del ramo.</p>
        <button onClick={onClear} type="button">
          Volver a la malla
        </button>
      </div>
    );
  }

  return (
    <ul aria-label="Resultados de búsqueda" className={styles.list}>
      {courses.map((course) => {
        const status = getCourseDisplayStatus(course, CURRICULUM_COURSES, progress);
        const config = COURSE_PROGRESS_CONFIG[status];
        const Icon = ICONS[status];
        const label = status === "available" ? "Sin cursar" : config.label;

        return (
          <li key={course.code}>
            <button
              aria-label={`${course.name}. Estado: ${label}. Toca para avanzar al siguiente estado.`}
              className={styles.result}
              onClick={() => onStatusChange(course)}
              type="button"
            >
              <Icon aria-hidden="true" className={`${styles.icon} ${config.textClassName}`} />

              <span className={styles.content}>
                <span className={styles.name}>{course.name}</span>
                <span className={styles.meta}>
                  {course.code} · {Math.ceil(course.semester / 2)}.º año · Semestre{" "}
                  {course.semester} · {course.credits} SCT
                </span>
              </span>

              <span className={`${styles.status} ${config.textClassName}`}>{label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
