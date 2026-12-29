"use client";

export default function CourseButton({ course }: { course: string }) {
  return (
    <button
      className="btn s"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("lotus:course", { detail: course }));
        location.hash = "contact";
      }}
    >
      Learn More
    </button>
  );
}
