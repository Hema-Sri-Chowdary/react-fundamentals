
function ProfileCard() {
  const profiles = [
    {
      name: "Aarav ",
      email: "aarav@gmail.com",
      designation: "Frontend Developer",
      image: "https://i.pravatar.cc/150?img=1"
    },
    {
      name: "Priya ",
      email: "priya@gmail.com",
      designation: "UI/UX Designer",
      image: "https://i.pravatar.cc/150?img=10"
    },
    {
      name: "Rahul",
      email: "rahul@gmail.com",
      designation: "Backend Developer",
      image: "https://i.pravatar.cc/150?img=7"
    }
  ];

  return (
    <div>
      <h2>Our Team</h2>

      <div className="profile-list">
        {profiles.map((person) => (
          <div className="profile-card" key={person.email}>
            <img src={person.image} alt={person.name} />

            <h3>{person.name}</h3>
            <p>{person.designation}</p>
            <p>{person.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfileCard;
