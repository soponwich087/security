//after add codeql
function getUser(db, name) {
  const query = "SELECT * FROM users WHERE name = ?"; 

  return new Promise((resolve, reject) => {
    db.query(query, [name], (err, results) => { 
      if (err) {
        return reject(err);
      }
      resolve(results);
    });
  });
}


module.exports = { getUser };