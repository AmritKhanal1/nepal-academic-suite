import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const GRADING_SCALE = [
  { grade: 'A+', point: 4.0, range: '90-100', remark: 'Outstanding' },
  { grade: 'A', point: 3.6, range: '80-89', remark: 'Excellent' },
  { grade: 'B+', point: 3.2, range: '70-79', remark: 'Very Good' },
  { grade: 'B', point: 2.8, range: '60-69', remark: 'Good' },
  { grade: 'C+', point: 2.4, range: '50-59', remark: 'Satisfactory' },
  { grade: 'C', point: 2.0, range: '40-49', remark: 'Acceptable' },
  { grade: 'D', point: 1.6, range: '35-39', remark: 'Basic' },
  { grade: 'NG', point: 0.0, range: '0-34', remark: 'Non-Graded' },
];

export function calculateGPA(subjects: { grade: string; credit: number }[]) {
  let totalPoints = 0;
  let totalCredits = 0;

  subjects.forEach(sub => {
    const scale = GRADING_SCALE.find(s => s.grade === sub.grade);
    if (scale) {
      totalPoints += scale.point * sub.credit;
      totalCredits += sub.credit;
    }
  });

  return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
}

export function gpaToGrade(gpa: number) {
  if (gpa >= 3.6) return 'A+';
  if (gpa >= 3.2) return 'A';
  if (gpa >= 2.8) return 'B+';
  if (gpa >= 2.4) return 'B';
  if (gpa >= 2.0) return 'C+';
  if (gpa >= 1.6) return 'C';
  if (gpa >= 1.2) return 'D';
  return 'NG';
}
