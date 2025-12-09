import "../../css/componets/report/reportDescription.css";

export default function ReportDescription({
  description,
  setDescription,
  image,
  setImage,
}) {
  return (
    <div className="reportDescription">
      <h2>Description</h2>
      <textarea
        placeholder="Give a Brief Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <h2>Image (Optional)</h2>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0] || null)}
      />
    </div>
  );
}
