import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchUser } from "../../Redux/Auth/auth.action";
import { createChat } from "../../Redux/Message/message.action";

const SearchUser = () => {
  const [username, setUsername] = useState();
  const dispatch = useDispatch();
  const { message, auth } = useSelector((store) => store);

  const handleSearchUser = (e) => {
    const value = e.target.value;
    setUsername(value);
    console.log("search user....", value);
    if (value.trim() !== "") {
      dispatch(searchUser(value));
    }
  };
  const handleClick = (id) => {
    dispatch(createChat({ userId: id }));
  };
  return (
    <>
      <div className="py-5 relative">
        <input
          className="bg-transparent border border-[#3b4054] outline-none w-full px-5 py-3 rounded-full"
          placeholder="search user..."
          onChange={handleSearchUser}
          type="text"
        />
        {username &&
          auth.searchUser.map((item) => (
            <Card
              key={item.id}
              className="absolute w-full z-10 top-[4.5rem] cursor-pointer"
            >
              <CardHeader
                onClick={() => {
                  handleClick(item.id);
                  setUsername("");
                }}
                avatar={
                  <Avatar src="https://cdn.pixabay.com/photo/2017/08/04/11/49/person-2579938_1280.jpg" />
                }
                title={item.firstName + " " + item.lastName}
                subheader={
                  item.firstName.toLowerCase() +
                  " " +
                  item.lastName.toLowerCase()
                }
              />
            </Card>
          ))}
      </div>
    </>
  );
};

export default SearchUser;
