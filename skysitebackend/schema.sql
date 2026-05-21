CREATE TABLE IF NOT EXISTS rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    room_number TEXT NOT NULL,
    floor TEXT,
    room_type TEXT,
    capacity INTEGER,
    rent REAL,
    status TEXT DEFAULT 'Available',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO rooms
(
  room_number,
  floor,
  room_type,
  capacity
)
VALUES
(
  '101',
  '1',
  'AC',
  2
);

