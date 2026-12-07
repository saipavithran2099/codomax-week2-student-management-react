import React from "react";

/**
 * Displays live summary metrics derived from the students array prop.
 */
export default function StatsGrid({ students }) {
  const total = students.length;
  const departmentsCount = new Set(students.map((s) => s.department)).size;
  const avgCgpa =
    total > 0
      ? (students.reduce((sum, s) => sum + Number(s.cgpa || 0), 0) / total).toFixed(2)
      : "0.00";
  const activeCount = students.filter((s) => s.status === "Active").length;

  const cards = [
    { label: "Total Students", value: total, tone: "primary" },
    { label: "Active Learners", value: activeCount, tone: "success" },
    { label: "Departments", value: departmentsCount, tone: "cyan" },
    { label: "Average CGPA", value: avgCgpa, tone: "amber" },
  ];

  return (
    <section className="stats-grid" aria-label="Student statistics">
      {cards.map((card) => (
        <article key={card.label} className={`stat-card tone-${card.tone}`}>
          <span className="stat-label">{card.label}</span>
          <strong className="stat-value">{card.value}</strong>
        </article>
      ))}
    </section>
  );
}
