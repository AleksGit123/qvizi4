import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setUsers(response.data);
        setIsLoading(false);
      })
      .catch(error => {
        console.log(error);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return <h2>Loading Users....</h2>;
  }

  return (
    <>
      <div>
        <h2>Users List</h2>
        <div>
          {users.map(user => (
            <div key={user.id}>
              <h2>{user.name}</h2>
              <h3>{user.email}</h3>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default UserList;