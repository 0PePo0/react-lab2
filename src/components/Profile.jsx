import Image from "./Image";

const Profile = ({ name, role, avatarUrl, ...props }) => {
  return (
    <div  {...props}>
      <Image src={avatarUrl} alt={`${name}'s avatar`} className={"img"} />
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
};

export default Profile;