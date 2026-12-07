import test from "node:test";
import assert from "node:assert/strict";
import { validateStudentForm } from "./validation.js";

const existing = [
  {
    id: 1,
    rollNumber: "CS2026001",
    fullName: "Saipavithran MD",
    email: "sai@college.edu",
    phone: "9876543210",
    department: "Computer Science",
    semester: 6,
    cgpa: 8.9,
  },
];

test("accepts valid new student", () => {
  const errors = validateStudentForm(
    {
      rollNumber: "CS2026002",
      fullName: "Arun Kumar",
      email: "arun@college.edu",
      phone: "9123456789",
      department: "Computer Science",
      semester: 4,
      cgpa: 8.5,
    },
    existing
  );
  assert.deepEqual(errors, {});
});

test("rejects duplicate roll number and invalid fields", () => {
  const errors = validateStudentForm(
    {
      rollNumber: "cs2026001",
      fullName: "A",
      email: "bad-email",
      phone: "123",
      department: "",
      semester: 10,
      cgpa: 11,
    },
    existing
  );
  assert.ok(errors.rollNumber);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.department);
  assert.ok(errors.semester);
  assert.ok(errors.cgpa);
});

test("allows updating same student without duplicate error", () => {
  const errors = validateStudentForm(
    {
      rollNumber: "CS2026001",
      fullName: "Saipavithran MD",
      email: "sai@college.edu",
      phone: "9876543210",
      department: "Computer Science",
      semester: 7,
      cgpa: 9.1,
    },
    existing,
    1
  );
  assert.deepEqual(errors, {});
});
