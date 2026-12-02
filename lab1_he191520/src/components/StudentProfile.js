function StudentProfile({ student, isOnline, onToggleStatus }) {
  return (
    <section className="profile" aria-label="Student profile">
      <div className="profile-header">
        <div className="avatar-wrap">
          <img className="avatar" src={student.avatar} alt={`${student.fullName}'s avatar`} />
          <span className={`status-badge ${isOnline ? 'online' : 'offline'}`}>{isOnline ? 'Online' : 'Offline'}</span>
        </div>
        <div>
          <h1>{student.fullName}</h1>
          <p>Student Profile Card</p>
          <p>Student ID: {student.studentId}</p>
        </div>
      </div>

      <h2>Information</h2>
      <p>Class: {student.className}</p>
      <p>Subject: {student.subject}</p>

      <h2>Hobbies</h2>
      <ul className="hobbies">
        {student.hobbies.map(hobby => <li key={hobby}>{hobby}</li>)}
      </ul>

      <h2>Current Student Status</h2>
      <p role="status">{isOnline ? 'Online — Student is available now.' : 'Offline — Student is not available now.'}</p>
      <button type="button" onClick={onToggleStatus}>
        Switch to {isOnline ? 'Offline' : 'Online'}
      </button>
    </section>
  );
}

export default StudentProfile;
