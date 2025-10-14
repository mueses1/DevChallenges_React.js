import React, { useState } from "react";

export default function Tabs() {
  const [active, setActive] = useState("Descripción");
  const tabs = ["Descripción", "Opiniones", "Detalles"];

  return (
    <section className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-2xl shadow-sm">
      <div className="flex gap-6 border-b pb-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`pb-2 font-medium ${
              active === tab ? "border-b-2 border-black" : "text-gray-500"
            }`}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

    </section>
  );
}
