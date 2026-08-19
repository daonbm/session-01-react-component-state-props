import React from 'react'

function ChildComponent2({ id, subject = "TypeScript" }) {
  return (
    <>
      <p>Id: {id}</p>
      <p>Name: {subject}</p>
    </>
  );
}

export default ChildComponent2