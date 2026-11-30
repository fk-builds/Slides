import React from 'react'

export default function TeacherCredit({ teacherName }) {
  return (
    <div className="tc-wrap">
      <div className="tc-label">SUBMITTED TO</div>
      <div className="tc-name">{teacherName}</div>
      <div className="tc-line" aria-hidden="true" />
    </div>
  )
}
