/**
 * Validates student form data and returns an object of field errors.
 * Empty object means the form is valid.
 */
export function validateStudentForm(values, existingStudents = [], editingId = null) {
  const errors = {};

  const roll = (values.rollNumber || "").trim().toUpperCase();
  if (!roll) {
    errors.rollNumber = "Roll number is required.";
  } else if (!/^[A-Z0-9-]{4,16}$/.test(roll)) {
    errors.rollNumber = "Use 4–16 alphanumeric characters (e.g., CS2026001).";
  } else {
    const duplicateRoll = existingStudents.some(
      (student) => student.rollNumber.toUpperCase() === roll && student.id !== editingId
    );
    if (duplicateRoll) {
      errors.rollNumber = "This roll number is already registered.";
    }
  }

  const name = (values.fullName || "").trim();
  if (!name) {
    errors.fullName = "Full name is required.";
  } else if (name.length < 3 || name.length > 80) {
    errors.fullName = "Full name must be between 3 and 80 characters.";
  } else if (!/^[a-zA-Z\s.'-]+$/.test(name)) {
    errors.fullName = "Name can only contain letters, spaces, dots, or hyphens.";
  }

  const email = (values.email || "").trim().toLowerCase();
  if (!email) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  } else {
    const duplicateEmail = existingStudents.some(
      (student) => student.email.toLowerCase() === email && student.id !== editingId
    );
    if (duplicateEmail) {
      errors.email = "This email is already registered.";
    }
  }

  const phone = (values.phone || "").trim();
  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!values.department) {
    errors.department = "Please select a department.";
  }

  const semester = Number(values.semester);
  if (!Number.isInteger(semester) || semester < 1 || semester > 8) {
    errors.semester = "Semester must be a whole number between 1 and 8.";
  }

  const cgpa = Number(values.cgpa);
  if (values.cgpa === "" || values.cgpa === null || Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
    errors.cgpa = "CGPA must be between 0.0 and 10.0.";
  }

  return errors;
}
