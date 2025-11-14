export default function Player({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = "N/A",
  image = "/file.svg",
}) {
  return (
    <div
      className="bg-white shadow-lg rounded-lg p-4 flex flex-col items-center h-[100%]"
      style={{ border: "2px solid #e5e7eb" }}
    >
      <img
        src={image}
        alt={name}
        width={150}
        height={150}
        className="rounded-full object-cover"
      />
      <h2 className="text-xl font-bold mt-3">{name}</h2>
      <p className="text-gray-600">Team: {team}</p>
      <p className="text-gray-600">Nationality: {nationality}</p>
      <p className="text-gray-600">Jersey Number: {jerseyNumber}</p>
      <p className="text-gray-600">Age: {age}</p>
    </div>
  );
}
