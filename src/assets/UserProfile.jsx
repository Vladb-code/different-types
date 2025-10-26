import { useState } from "react";

const UserProfile = () => {
  const [user, setUser] = useState({
    name: "Иван",
    age: 25,
    isActive: true,
  });

  const handleName = () => {
    setUser((prevUser) => ({
      ...prevUser,
      name: "Георгий",
    }));
  };

  const handleAge = () => {
    setUser((prevUser) => ({
      ...prevUser,
      age: prevUser.age + 1,
    }));
  };

  const handleActive = () => {
    setUser((prevUser) => ({
      ...prevUser,
      isActive: false,
    }));
  };

  return (
    <>
      <div>
        <h1>Профиль пользователя</h1>
        <h3>Имя: {user.name} </h3>
        <h3>Возраст: {user.age}</h3>
        <h3>Активен: {user.isActive ? "Да" : "Нет"}</h3>
        <button onClick={handleName}>"Сменить имя"</button>
        <button onClick={handleAge}>"Увеличить возраст"</button>
        <button onClick={handleActive}>"Переключить активность"</button>
      </div>
    </>
  );
};

export default UserProfile;
