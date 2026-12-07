import React, { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import StatsGrid from "./components/StatsGrid";
import StudentForm from "./components/StudentForm";
import SearchFilterBar from "./components/SearchFilterBar";
import StudentList from "./components/StudentList";
import StudentDetailModal from "./components/StudentDetailModal";
import ConfirmModal from "./components/ConfirmModal";
import { INITIAL_STUDENTS } from "./data/initialStudents";

const STORAGE_KEY = "codomax_week2_students_v1";

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
    } catch {
      return INITIAL_STUDENTS;
    }
  });

  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors in restricted browser contexts
    }
  }, [students]);

  const showToast = (message, tone = "success") => {
    setToast({ message, tone });
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleSaveStudent = (payload) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...payload, updatedAt: new Date().toISOString() }
            : student
        )
      );
      setEditingStudent(null);
      showToast(`Updated record for ${payload.fullName}.`);
      return;
    }

    const newStudent = {
      id: Date.now(),
      ...payload,
      createdAt: new Date().toISOString(),
    };
    setStudents((prev) => [newStudent, ...prev]);
    showToast(`Registered ${payload.fullName} successfully.`);
  };

  const handleConfirmDelete = (id) => {
    const target = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingStudent?.id === id) {
      setEditingStudent(null);
    }
    setDeletingStudent(null);
    showToast(`Deleted record${target ? ` for ${target.fullName}` : ""}.`, "info");
  };

  const handleResetSample = () => {
    setStudents(INITIAL_STUDENTS);
    setEditingStudent(null);
    setSearchQuery("");
    setDepartmentFilter("ALL");
    showToast("Sample student dataset restored.", "info");
  };

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = students.filter((student) => {
      const matchesDept =
        departmentFilter === "ALL" || student.department === departmentFilter;
      if (!matchesDept) return false;
      if (!q) return true;

      return (
        student.fullName.toLowerCase().includes(q) ||
        student.rollNumber.toLowerCase().includes(q) ||
        student.email.toLowerCase().includes(q) ||
        student.department.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "name") return a.fullName.localeCompare(b.fullName);
      if (sortBy === "cgpa") return Number(b.cgpa) - Number(a.cgpa);
      if (sortBy === "roll") return a.rollNumber.localeCompare(b.rollNumber);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [students, searchQuery, departmentFilter, sortBy]);

  return (
    <div className="app-shell">
      <Navbar totalStudents={students.length} onResetSample={handleResetSample} />

      <main className="container main-content">
        {toast && (
          <div className={`toast toast-${toast.tone}`} role="status">
            {toast.message}
          </div>
        )}

        <StatsGrid students={students} />

        <div className="workspace-grid">
          <StudentForm
            editingStudent={editingStudent}
            existingStudents={students}
            onSaveStudent={handleSaveStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />

          <section className="card directory-card" aria-label="Student directory">
            <div className="card-header">
              <div>
                <span className="eyebrow">Directory</span>
                <h2>Registered Students</h2>
              </div>
            </div>

            <SearchFilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              departmentFilter={departmentFilter}
              onDepartmentChange={setDepartmentFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              resultCount={filteredStudents.length}
            />

            <StudentList
              students={filteredStudents}
              editingId={editingStudent?.id ?? null}
              onView={setViewingStudent}
              onEdit={setEditingStudent}
              onDelete={setDeletingStudent}
            />
          </section>
        </div>
      </main>

      <StudentDetailModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={setEditingStudent}
      />

      <ConfirmModal
        student={deletingStudent}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingStudent(null)}
      />
    </div>
  );
}
