"use client";

import { useRouter } from "next/navigation";

export default function ScrollButton({ className, id, targetId, href, children }) {
  const router = useRouter();

  function handleClick() {
    if (href) {
      router.push(href);
      return;
    }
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