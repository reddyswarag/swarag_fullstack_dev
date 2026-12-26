-- SELECT * FROM cars
--     WHERE ( 
--         brand NOT IN ('Ford', 'Triumph', 'Chevrolet', 'Dodge') 
--         OR price < 50000)
--         AND sold IS FALSE;


-- SELECT * FROM cars
--     WHERE color NOT IN ('red', 'blue', 'white')
--     AND brand NOT IN ('Aston Martin', 'Bentley', 'Jaguar')
--     AND sold IS FALSE;

-- SELECT * FROM cars
--     WHERE ((
--         brand = 'Dodge'
--         AND year BETWEEN 1960 AND 1969)
--     OR (
--         brand IN ('Ford', 'Triumph')
--         AND year BETWEEN 1970 AND 1979
--     )) AND sold IS FALSE;



-- ORDER BY

-- SELECT * FROM cars
--     WHERE (
--         condition != 5
--         AND sold IS FALSE
--     ) 
--     ORDER BY condition DESC, price;


-- LIMIT

-- SELECT * FROM cars
--     ORDER BY price DESC
--     LIMIT 1;

-- SELECT * FROM cars
--     WHERE color LIKE '%red%'
--     AND sold IS FALSE
--     ORDER BY price
--     LIMIT 5;

Aggregators

SELECT COUNT(*) FROM cars
    WHERE sold IS TRUE;

SELECT COUNT(*) FROM cars
    WHERE sold IS FALSE;

SELECT MAX(price) AS max_price FROM cars
    WHERE sold IS TRUE;

SELECT AVG(price) AS avgPrice_bentley FROM cars
    WHERE brand = 'Bentley';

SELECT 
    CEIL(AVG(price)) AS avg,
    MAX(price), 
    MIN(price)  
FROM cars
    WHERE sold IS TRUE;

