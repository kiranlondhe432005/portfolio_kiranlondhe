import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const followerRef = useRef(null);
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);

  // Mouse coords
  const mouseRef = useRef({ x: 0, y: 0 });
  const followerPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only enable custom cursor on desktop devices (pointer/mouse available)
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    // Enable HTML cursor hide class
    document.documentElement.classList.add("custom-cursor-active");

    const onMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      setHidden(false);
    };

    const onMouseLeave = () => {
      setHidden(true);
    };

    const onMouseEnter = () => {
      setHidden(false);
    };

    // Listen to interactives for hover expand effect
    const onMouseOverInteractives = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === "BUTTON" || 
        target.tagName === "A" || 
        target.closest("button") || 
        target.closest("a") || 
        target.closest(".glass-card") || 
        target.classList.contains("cursor-pointer");

      setHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mouseover", onMouseOverInteractives);

    // Smooth lerp loop
    let animId;
    const updateFollower = () => {
      // Lerp calculations: followerPos = followerPos + (mousePos - followerPos) * speed
      const ease = 0.15;
      const targetX = mouseRef.current.x;
      const targetY = mouseRef.current.y;
      
      const fx = followerPosRef.current.x;
      const fy = followerPosRef.current.y;

      const nextX = fx + (targetX - fx) * ease;
      const nextY = fy + (targetY - fy) * ease;

      followerPosRef.current.x = nextX;
      followerPosRef.current.y = nextY;

      // Update actual DOM elements directly for high performance
      if (dotRef.current) {
        dotRef.current.style.left = `${targetX}px`;
        dotRef.current.style.top = `${targetY}px`;
      }
      if (followerRef.current) {
        followerRef.current.style.left = `${nextX}px`;
        followerRef.current.style.top = `${nextY}px`;
      }

      animId = requestAnimationFrame(updateFollower);
    };

    updateFollower();

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mouseover", onMouseOverInteractives);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`hidden md:block pointer-events-none ${hovered ? "cursor-hover" : ""}`}>
      {/* Target Dot */}
      <div 
        ref={dotRef}
        className="cursor-dot fixed pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
      />
      {/* Outer Follower */}
      <div 
        ref={followerRef}
        className="cursor-follower fixed pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}
