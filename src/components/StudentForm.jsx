const StudentForm = ({ isEditing, formData, setFormData, handleCancel, handleSubmit, studentFormRef }) => {

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    return (
        <div className="card" ref={studentFormRef}>
            <h3>{isEditing ? "Edit Student" : "Add New Student"}</h3>

            <form onSubmit={handleSubmit} className="student-form">
                <div className="form-group">
                    <label>Student Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter student name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Age</label>
                    <input
                        type="number"
                        name="age"
                        min="1"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Enter age"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Course</label>
                    <select
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                    >
                        <option value="MERN Stack">MERN Stack</option>
                        <option value="Python">Python</option>
                        <option value="Java">Java</option>
                        <option value="UI/UX">UI/UX</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Active">Active</option>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-primary">
                        {isEditing ? "Update Student" : "Add Student"}
                    </button>

                    {isEditing && (
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default StudentForm;