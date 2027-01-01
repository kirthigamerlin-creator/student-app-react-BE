import { useState } from "react";

const QueryPlayground = ({queryData, setQueryData, handleRun}) => {

    return (
        <div className="card">
            <h3>MongoDB Query Playground</h3>
            <p>Practice filtering student records.</p>

            <div className="query-form">
                <select
                    value={queryData.operator}
                    onChange={(e) => setQueryData({...queryData, operator: e.target.value})}
                >
                    <option value="$gt">$gt</option>
                    <option value="$lt">$lt</option>
                    <option value="$in">$in</option>
                    <option value="$exists">$exists</option>
                </select>

                <select
                    value={queryData.field}
                    onChange={(e) => setQueryData({...queryData, field: e.target.value})}
                >
                    <option value="age">Age</option>
                    <option value="name">Name</option>
                    <option value="course">Course</option>
                    <option value="status">Status</option>
                </select>

                <input
                    type="text"
                    placeholder="Enter value"
                    value={queryData.value}
                    onChange={(e) => setQueryData({...queryData, value: e.target.value})}
                />

                <button className="btn-primary" onClick={handleRun}>
                    Run Query
                </button>
            </div>
        </div>
    )
}

export default QueryPlayground;