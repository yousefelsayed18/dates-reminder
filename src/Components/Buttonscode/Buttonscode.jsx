import React from "react";

export default function Buttonscode({ deleteItems ,returnItem }) {
  return (
    <>
      <div className=" flex justify-around mt-2">
        <button onClick={ deleteItems} className="btn-1 p-2 cursor-pointer">
          مسح كل المواعيد
        </button>
        <button onClick={returnItem} className="btn-2 p-2 cursor-pointer">عرض كل المواعيد</button>
      </div>
    </>
  );
}
