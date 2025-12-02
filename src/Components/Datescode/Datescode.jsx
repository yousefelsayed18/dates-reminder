import React from "react";

export default function Datescode({person}) {
  return (
    <>
      <h1 className=" fonts text-center text-red-400"> لديك {person.length} مواعيد اليوم</h1>
    </>
  );
}
