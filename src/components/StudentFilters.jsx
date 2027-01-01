import { useState } from "react";

const StudentFilters = ({filters, setFilters}) => {

    return (
        <div className="card">
            <h3>Student Search</h3>
            
            <div className="filters">
                <input
                    type="text"
                    placeholder="Search students..."
                    value={filters.name}
                    onChange={(e) => setFilters({...filters, name: e.target.value})}
                />

                <select
                    value={filters.course}
                    onChange={(e) => setFilters({...filters, course: e.target.value})}
                >
                    <option value="">All Courses</option>
                    <option value="MERN Stack">MERN Stack</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                    <option value="UI/UX">UI/UX</option>
                </select>

                <select
                    value={filters.status}
                    onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                    <option value="">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                </select>
            </div>
        </div>
    );
}

export default StudentFilters;