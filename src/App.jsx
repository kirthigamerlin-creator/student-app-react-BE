import { useEffect, useState, useRef } from 'react';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import StudentFilters from './components/StudentFilters';
import QueryPlayground from './components/QueryPlayground';
import { getStudents, addStudent, updateStudent, deleteStudent, queryStudents } from './services/studentService';
import './App.css';

function App() {
  const emptyForm = {
    name: "",
    age: "",
    course: "MERN Stack",
    status: "Active",
  };

  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [queryError, setQueryError] = useState('');
  const [querySuccess, setQuerySuccess] = useState('');
  const [formData, setFormData] = useState(emptyForm);
  const [activeStudentsCount, setActiveStudentsCount] = useState(0);
  const [completedStudentsCount, setCompletedStudentsCount] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [filters, setFilters] = useState({
    name: '',
    course: '',
    status: ''
  });
  const [queryData, setQueryData] = useState({
    operator: '$gt',
    field: 'age',
    value: ''
  });
  const studentFormRef = useRef(null);

  useEffect(() => {
    setError('');
    getStudents(filters).then((response) => {
      if (response.data) {
        setStudents(response.data);
      }
    }).catch(() => {
      setError('Unable to fetch data');
    })
  }, [refreshKey, filters]);

  useEffect(() => {
    setActiveStudentsCount(students.filter(student => student.status === 'Active').length);
    setCompletedStudentsCount(students.filter(student => student.status === 'Completed').length);
  }, [students]);

  useEffect(() => {
    if (success || error || querySuccess || queryError) {
      setTimeout(() => {
        setSuccess('');
        setError('');
        setQuerySuccess('');
        setQueryError('');
      }, 5000);
    }
  }, [success, error, querySuccess, queryError]);

  // cancel editing and reset form
  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  // edit student
  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData({
      name: student.name,
      age: student.age,
      course: student.course,
      status: student.status,
    });

    studentFormRef.current.scrollIntoView({ behavior: 'smooth' });
  }

  // delete student
  const handleDelete = (id) => {
    setError('');
    setSuccess('');
    if (id) {
      if (!window.confirm("Are you sure you want to delete this student?")) return;

      deleteStudent(id).then((deleteStudent) => {
        if (deleteStudent.data.success) {
          setStudents(students.filter(student => student._id !== id));
          setSuccess(deleteStudent.data.message);
        } else {
          setError(deleteStudent.data.message);
        }
      }).catch((error) => {
        setError('Error deleting student:', error);
      });
    }
  }

  // add / modify student
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    if (editingId) {
      try {
        const updateStudentResponse = await updateStudent(editingId, formData);
        if (updateStudentResponse.data.success) {
          setStudents(students.map(student => student._id === editingId ? updateStudentResponse.data.data : student));
          setFormData(emptyForm);
          setEditingId(null);
          setSuccess(updateStudentResponse.data.message);
        } else {
          setError(updateStudentResponse.data.message);
        }
      } catch (error) {
        setError('Error updating student:', error);
      }
    } else {
      addStudent(formData).then((addStudent) => {
        if (addStudent.data.success) {
          setFormData(emptyForm);
          setSuccess(addStudent.data.message);
          setRefreshKey(prev => prev + 1);
        } else {
          setError(addStudent.data.message);
        }
      }).catch((error) => {
        setError('Error adding student:', error);
      });
    }
  }

  // run query
  const handleRun = () => {
    setError('');
    setSuccess('');
    setQuerySuccess('');
    setQueryError('');
    if (queryData.operator && queryData.field && queryData.value) {
      queryStudents(queryData).then((queryResponse) => {
        if (queryResponse.data.success) {
          setStudents(queryResponse.data.data);
          setQuerySuccess('Query executed successfully');
        } else {
          setQueryError(queryResponse.data.message);
        }
      }).catch((error) => {
        setQueryError('Error executing query:', error);
      });
    } else {
      setQueryError('Please fill all query fields');
    }
  }

  return (
    <>
      <Navbar />

      <main className="container">
        <div className="page-heading">
          <h1>Student Management System</h1>
          <p>Manage students and practice MongoDB CRUD operations.</p>
        </div>

        <section className="stats-section">
          <StatCard title="Total Students" color="purple" count={students.length} icon="👥" />
          <StatCard title="Active Students" color="green" count={activeStudentsCount} icon="📚" />
          <StatCard title="Completed Students" color="blue" count={completedStudentsCount} icon="✅" />
        </section>

        {error && <div className='error'>{error}</div>}
        {success && <div className='success'>{success}</div>}

        <StudentForm isEditing={editingId !== null} formData={formData} setFormData={setFormData} handleCancel={handleCancel} handleSubmit={handleSubmit} studentFormRef={studentFormRef} />

        <StudentFilters filters={filters} setFilters={setFilters} />

        <StudentTable students={students} handleEdit={handleEdit} handleDelete={handleDelete} />

        {queryError && <div className='error'>{queryError}</div>}
        {querySuccess && <div className='success'>{querySuccess}</div>}
        <QueryPlayground queryData={queryData} setQueryData={setQueryData} handleRun={handleRun} />
      </main>
    </>
  )
}

export default App
