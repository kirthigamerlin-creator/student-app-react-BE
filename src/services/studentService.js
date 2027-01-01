import api from './api';

// get all students
const getStudents = (filters) => api.post('/students', { filters });

// add student
const addStudent = (studentData) => api.post('/addStudent', studentData);

// update student
const updateStudent = (id, studentData) => api.put(`/updateStudent/${id}`, studentData);

// delete student
const deleteStudent = (id) => api.delete(`/deleteStudent/${id}`);

// query students
const queryStudents = (query) => api.post('/queryStudents', { query });

export {getStudents, addStudent, updateStudent, deleteStudent, queryStudents};