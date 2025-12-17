create table users(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    name VARCHAR(50) not NULL,
    email VARCHAR(50) not NULL unique,
    password VARCHAR(200) not NULL,
    CreatedAt DATETIME DEFAULT GETDATE()
)