-- SQLite. Rows are fictional and unique by (campaign, user_id).
CREATE TABLE events (
 campaign TEXT, user_id INTEGER, age INTEGER, channel TEXT,
 plan INTEGER, opened INTEGER, applied INTEGER, activated INTEGER,
 PRIMARY KEY(campaign,user_id),
 CHECK(age BETWEEN 18 AND 25 AND plan IN (39,59,89)),
 CHECK(activated BETWEEN 0 AND applied AND applied BETWEEN 0 AND opened AND opened BETWEEN 0 AND 1)
);
-- In sqlite3 shell, import the downloaded CSV with .import --csv --skip 1 events.csv events
-- Change the WHERE clause to match the interactive cohort.
SELECT plan,COUNT(*) AS reached,SUM(opened) AS opened,SUM(applied) AS applied,
 SUM(activated) AS activated,ROUND(100.0*SUM(activated)/NULLIF(COUNT(*),0),2) AS rate
FROM events WHERE age BETWEEN 18 AND 25 GROUP BY plan ORDER BY plan;
