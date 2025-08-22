import Image from "next/image";

export default function CourseCard() {
  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center", fontSize: "2rem", fontWeight: "bold" }}>
        Our Courses
      </h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>
        
        <div style={{ border: "1px solid #ddd", borderRadius: "10px", overflow: "hidden" }}>
          <Image src="/matric.jpg" alt="Matric Science" width={400} height={250} style={{ objectFit: "cover" }} />
          <div style={{ padding: "15px" }}>
            <h2 style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Matric Science</h2>
            <p>Complete coaching for Matric Science students.</p>
          </div>
        </div>

        <div style={{ border: "1px solid #ddd", borderRadius: "10px", overflow: "hidden" }}>
          <Image src="/engineering.jpg" alt="Pre-Engineering" width={400} height={250} style={{ objectFit: "cover" }} />
          <div style={{ padding: "15px" }}>
            <h2 style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Intermediate Pre-Engineering</h2>
            <p>Coaching for Intermediate Pre-Engineering students.</p>
          </div>
        </div>

        <div style={{ border: "1px solid #ddd", borderRadius: "10px", overflow: "hidden" }}>
          <Image src="/medical.jpg" alt="Pre-Medical" width={400} height={250} style={{ objectFit: "cover" }} />
          <div style={{ padding: "15px" }}>
            <h2 style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Intermediate Pre-Medical</h2>
            <p>Coaching for Intermediate Pre-Medical students.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
