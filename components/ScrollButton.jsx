"use client";

export default function ScrollButton({ className, id, targetId, children }) {
  function handleClick() {
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <button type="button" className={className} id={id} onClick={handleClick}>
      {children}
    </button>
  );
}